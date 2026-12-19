"""Caso de uso: ejecutar un backtest y armar el informe para el usuario."""

import pandas as pd

from tradinglab.application.dto import (
    BacktestReport,
    BacktestRequest,
    EquityPointDTO,
    MetricsDTO,
    TradeDTO,
)
from tradinglab.application.ports import MarketDataProvider
from tradinglab.domain.backtest import run_backtest
from tradinglab.domain.instruments import get_instrument
from tradinglab.domain.metrics import compute_metrics

MAX_EQUITY_POINTS = 500
MAX_TRADES_RETURNED = 1_000
MIN_RELIABLE_TRADES = 30


def run_backtest_use_case(request: BacktestRequest, provider: MarketDataProvider) -> BacktestReport:
    instrument = get_instrument(request.symbol)
    frame = provider.load(instrument.symbol, request.timeframe)
    result = run_backtest(frame, request.strategy, instrument, request.initial_balance)

    split_time = None
    if request.oos_fraction > 0:
        split_time = frame.index[int(len(frame) * (1 - request.oos_fraction))]

    def segment(trade_time: pd.Timestamp) -> str:
        return (
            "out_of_sample" if split_time is not None and trade_time >= split_time else "in_sample"
        )

    in_trades = [t for t in result.trades if segment(t.entry_time) == "in_sample"]
    out_trades = [t for t in result.trades if segment(t.entry_time) == "out_of_sample"]
    if split_time is None:
        in_equity, out_equity = result.equity, None
    else:
        in_equity = result.equity[result.equity.index < split_time]
        out_equity = result.equity[result.equity.index >= split_time]

    in_metrics = compute_metrics(in_trades, in_equity)
    out_metrics = compute_metrics(out_trades, out_equity) if out_equity is not None else None

    warnings: list[str] = []
    if provider.is_synthetic:
        warnings.append(
            "Datos sintéticos: sirven para probar la plataforma, "
            "no para evaluar estrategias reales."
        )
    if in_metrics.trades < MIN_RELIABLE_TRADES:
        warnings.append(
            f"Pocas operaciones ({in_metrics.trades}): con menos de {MIN_RELIABLE_TRADES} "
            "los resultados no son estadísticamente confiables."
        )
    if result.skipped_entries:
        warnings.append(
            f"{result.skipped_entries} entradas omitidas: con ese stop y ese riesgo la cuenta "
            "no alcanza el lote mínimo."
        )
    if out_metrics and in_metrics.return_pct > 0 and out_metrics.return_pct <= 0:
        warnings.append(
            "Ganó en el tramo de prueba pero no en el de validación: posible sobreajuste."
        )

    step = max(1, len(result.equity) // MAX_EQUITY_POINTS)
    curve = [
        EquityPointDTO(time=ts.to_pydatetime(), equity=round(float(v), 2))
        for ts, v in result.equity.iloc[::step].items()
    ]
    trade_dtos = [
        TradeDTO(
            side=t.side,  # type: ignore[arg-type]
            segment=segment(t.entry_time),  # type: ignore[arg-type]
            entry_time=t.entry_time.to_pydatetime(),
            exit_time=t.exit_time.to_pydatetime(),
            entry_price=round(t.entry_price, 4),
            exit_price=round(t.exit_price, 4),
            lots=t.lots,
            pnl=round(t.pnl, 2),
            r_multiple=round(t.r_multiple, 3),
            exit_reason=t.exit_reason,
        )
        for t in result.trades[:MAX_TRADES_RETURNED]
    ]

    closes = frame["close"]
    return BacktestReport(
        symbol=instrument.symbol,
        timeframe=request.timeframe,
        data_source=provider.name,
        bars=len(frame),
        start=frame.index[0].to_pydatetime(),
        end=frame.index[-1].to_pydatetime(),
        in_sample=MetricsDTO.model_validate(in_metrics),
        out_of_sample=MetricsDTO.model_validate(out_metrics) if out_metrics else None,
        buy_and_hold_return_pct=round(float(closes.iloc[-1] / closes.iloc[0] - 1) * 100, 2),
        equity_curve=curve,
        trades=trade_dtos,
        warnings=warnings,
    )
