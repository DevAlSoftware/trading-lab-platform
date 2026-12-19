"""Motor de backtesting.

Reglas del juego (para no producir resultados engañosos):
1. Las señales se calculan al cierre de una vela y se ejecutan en la apertura de la
   siguiente: la estrategia nunca "ve el futuro".
2. Spread, deslizamiento y comisión se cobran en cada operación.
3. Si en una misma vela se tocan el stop y el objetivo, se asume que se tocó primero el stop.
4. Una sola posición a la vez; mientras haya una abierta se ignoran nuevas entradas.
5. El riesgo por operación (% del capital) define el tamaño de la posición.
"""

from dataclasses import dataclass

import numpy as np
import pandas as pd

from tradinglab.domain import indicators
from tradinglab.domain.errors import DataError
from tradinglab.domain.instruments import Instrument
from tradinglab.domain.risk import size_position
from tradinglab.domain.rules import Node, empty_signal, evaluate
from tradinglab.domain.strategy import Strategy

REQUIRED_COLUMNS = ("open", "high", "low", "close")
MIN_BARS = 100


@dataclass(frozen=True, slots=True)
class Trade:
    side: str  # "long" | "short"
    entry_time: pd.Timestamp
    exit_time: pd.Timestamp
    entry_price: float
    exit_price: float
    lots: float
    pnl: float
    r_multiple: float
    exit_reason: str  # stop_loss | take_profit | rule_exit | end_of_data


@dataclass(frozen=True, slots=True)
class BacktestResult:
    trades: list[Trade]
    equity: pd.Series
    skipped_entries: int


@dataclass(slots=True)
class _Position:
    side: int  # +1 largo, -1 corto
    entry_time: pd.Timestamp
    entry_fill: float
    lots: float
    stop: float
    take_profit: float | None
    risk_amount: float


def _validate(frame: pd.DataFrame) -> None:
    missing = [c for c in REQUIRED_COLUMNS if c not in frame.columns]
    if missing:
        raise DataError(f"Faltan columnas en los datos: {', '.join(missing)}")
    if len(frame) < MIN_BARS:
        raise DataError(f"Se necesitan al menos {MIN_BARS} velas (hay {len(frame)}).")
    if not isinstance(frame.index, pd.DatetimeIndex) or not frame.index.is_monotonic_increasing:
        raise DataError("Los datos deben estar ordenados por fecha.")


def _signal(node: Node | None, frame: pd.DataFrame, cache: dict[str, pd.Series]) -> np.ndarray:
    if node is None:
        return empty_signal(len(frame))
    return evaluate(node, frame, cache).to_numpy(dtype=bool)


def _close_position(
    pos: _Position, time: pd.Timestamp, exit_mid: float, reason: str, inst: Instrument
) -> Trade:
    exit_fill = exit_mid - pos.side * (inst.spread / 2 + inst.slippage)
    gross = pos.side * (exit_fill - pos.entry_fill) * pos.lots * inst.contract_size
    pnl = gross - 2 * inst.commission_per_lot * pos.lots
    return Trade(
        side="long" if pos.side == 1 else "short",
        entry_time=pos.entry_time,
        exit_time=time,
        entry_price=pos.entry_fill,
        exit_price=exit_fill,
        lots=pos.lots,
        pnl=pnl,
        r_multiple=pnl / pos.risk_amount if pos.risk_amount > 0 else 0.0,
        exit_reason=reason,
    )


def _check_barriers(
    pos: _Position, open_: float, high: float, low: float
) -> tuple[float, str] | None:
    """Stop y objetivo dentro de la vela. El stop tiene prioridad (criterio conservador)."""
    if pos.side == 1:
        if open_ <= pos.stop:
            return open_, "stop_loss"
        if low <= pos.stop:
            return pos.stop, "stop_loss"
        if pos.take_profit is not None:
            if open_ >= pos.take_profit:
                return open_, "take_profit"
            if high >= pos.take_profit:
                return pos.take_profit, "take_profit"
    else:
        if open_ >= pos.stop:
            return open_, "stop_loss"
        if high >= pos.stop:
            return pos.stop, "stop_loss"
        if pos.take_profit is not None:
            if open_ <= pos.take_profit:
                return open_, "take_profit"
            if low <= pos.take_profit:
                return pos.take_profit, "take_profit"
    return None


def _open_position(
    side: int,
    time: pd.Timestamp,
    open_mid: float,
    atr_value: float,
    balance: float,
    strategy: Strategy,
    inst: Instrument,
) -> _Position | None:
    stop = strategy.stop_loss
    stop_distance = stop.value if stop.type == "points" else stop.value * atr_value
    if not np.isfinite(stop_distance) or stop_distance <= 0:
        return None
    risk_amount = balance * strategy.risk_per_trade_pct / 100
    # Distancia efectiva: incluye lo que cuestan spread y deslizamiento al salir por stop.
    effective_distance = stop_distance + inst.spread + 2 * inst.slippage
    lots = size_position(risk_amount, effective_distance, inst)
    if lots <= 0:
        return None
    reward = strategy.take_profit.rr * stop_distance if strategy.take_profit else None
    return _Position(
        side=side,
        entry_time=time,
        entry_fill=open_mid + side * (inst.spread / 2 + inst.slippage),
        lots=lots,
        stop=open_mid - side * stop_distance,
        take_profit=None if reward is None else open_mid + side * reward,
        risk_amount=risk_amount,
    )


def run_backtest(
    frame: pd.DataFrame,
    strategy: Strategy,
    instrument: Instrument,
    initial_balance: float = 10_000.0,
) -> BacktestResult:
    _validate(frame)
    cache: dict[str, pd.Series] = {}
    entry_long = _signal(strategy.entry_long, frame, cache)
    entry_short = _signal(strategy.entry_short, frame, cache)
    exit_long = _signal(strategy.exit_long, frame, cache)
    exit_short = _signal(strategy.exit_short, frame, cache)
    allow_long = strategy.direction in ("long", "both")
    allow_short = strategy.direction in ("short", "both")

    if strategy.stop_loss.type == "atr":
        atr = indicators.compute("atr", frame, strategy.stop_loss.period).to_numpy(dtype=float)
    else:
        atr = np.full(len(frame), np.nan)

    opens, highs, lows, closes = (frame[c].to_numpy(dtype=float) for c in REQUIRED_COLUMNS)
    times = frame.index
    n = len(frame)

    balance = initial_balance
    position: _Position | None = None
    trades: list[Trade] = []
    skipped = 0
    equity = np.empty(n)

    for i in range(n):
        # 1) Salida por regla: la señal de la vela anterior se ejecuta en esta apertura.
        if position is not None and i > 0:
            wants_exit = exit_long[i - 1] if position.side == 1 else exit_short[i - 1]
            if wants_exit:
                trade = _close_position(position, times[i], opens[i], "rule_exit", instrument)
                balance += trade.pnl
                trades.append(trade)
                position = None

        # 2) Entrada: la señal de la vela anterior se ejecuta en esta apertura.
        if position is None and i > 0 and balance > 0:
            side = 0
            if allow_long and entry_long[i - 1]:
                side = 1
            elif allow_short and entry_short[i - 1]:
                side = -1
            if side:
                position = _open_position(
                    side, times[i], opens[i], atr[i - 1], balance, strategy, instrument
                )
                if position is None:
                    skipped += 1

        # 3) Stop / objetivo dentro de la vela.
        if position is not None:
            hit = _check_barriers(position, opens[i], highs[i], lows[i])
            if hit is not None:
                price, reason = hit
                trade = _close_position(position, times[i], price, reason, instrument)
                balance += trade.pnl
                trades.append(trade)
                position = None

        # 4) Valor de la cuenta al cierre de la vela.
        floating = 0.0
        if position is not None:
            floating = (
                position.side
                * (closes[i] - position.entry_fill)
                * position.lots
                * instrument.contract_size
            )
        equity[i] = balance + floating

    if position is not None:
        trade = _close_position(position, times[-1], closes[-1], "end_of_data", instrument)
        balance += trade.pnl
        trades.append(trade)
        equity[-1] = balance

    return BacktestResult(
        trades=trades, equity=pd.Series(equity, index=times), skipped_entries=skipped
    )
