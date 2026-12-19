import numpy as np
import pytest
from conftest import ALWAYS_LONG, make_frame

from tradinglab.domain.backtest import run_backtest
from tradinglab.domain.instruments import Instrument
from tradinglab.domain.metrics import compute_metrics
from tradinglab.domain.strategy import Strategy


def _strategy(stop_points: float, risk_pct: float = 1.0, rr: float | None = None) -> Strategy:
    payload = {
        "name": "siempre largo",
        "direction": "long",
        "entry_long": {"all": [ALWAYS_LONG]},
        "stop_loss": {"type": "points", "value": stop_points},
        "risk_per_trade_pct": risk_pct,
    }
    if rr:
        payload["take_profit"] = {"rr": rr}
    return Strategy.model_validate(payload)


def _uptrend():
    closes = np.linspace(100, 200, 200)
    opens = np.concatenate([[100.0], closes[:-1]])
    return make_frame(opens, closes + 0.1, opens - 0.1, closes)


def test_entry_is_filled_on_the_next_bar_open(free_instrument):
    frame = _uptrend()
    result = run_backtest(frame, _strategy(10), free_instrument)
    assert result.trades[0].entry_time == frame.index[1]
    assert result.trades[0].entry_price == pytest.approx(frame["open"].iloc[1])


def test_uptrend_makes_money_and_closes_at_end_of_data(free_instrument):
    frame = _uptrend()
    result = run_backtest(frame, _strategy(10), free_instrument)
    assert len(result.trades) == 1
    trade = result.trades[0]
    assert trade.exit_reason == "end_of_data"
    expected = (frame["close"].iloc[-1] - frame["open"].iloc[1]) * trade.lots
    assert trade.pnl == pytest.approx(expected)
    assert trade.pnl > 0


def test_costs_reduce_profit_with_the_expected_amount():
    free = Instrument("T", "t", 1.0, 0.01, 0.01, 0.0, 0.0, 0.0)
    costly = Instrument("T", "t", 1.0, 0.01, 0.01, 1.0, 0.5, 0.0)
    frame = _uptrend()
    pnl_free = run_backtest(frame, _strategy(10), free).trades[0].pnl
    trade = run_backtest(frame, _strategy(10), costly).trades[0]
    assert trade.pnl < pnl_free
    # costo total por unidad = spread + 2 * deslizamiento
    expected = (frame["close"].iloc[-1] - frame["open"].iloc[1] - 2.0) * trade.lots
    assert trade.pnl == pytest.approx(expected)


def test_stop_loss_loses_exactly_the_risked_amount(gold_like):
    opens = [100.0, 100.0, 100.0, 100.0, 91.0]
    highs = [100.5, 100.5, 100.5, 100.0, 91.5]
    lows = [99.5, 99.5, 99.5, 90.0, 90.5]
    closes = [100.0, 100.0, 100.0, 91.0, 91.0]
    frame = _pad(make_frame(opens, highs, lows, closes))
    first = run_backtest(frame, _strategy(5), gold_like).trades[0]
    assert first.exit_reason == "stop_loss"
    # riesgo 1 % de 10 000 = 100 -> lotes = 100 / (5 * 100) = 0.2
    assert first.lots == pytest.approx(0.2)
    assert first.pnl == pytest.approx(-100.0)
    assert first.r_multiple == pytest.approx(-1.0)


def _pad(frame):
    """Agrega velas planas al final para cumplir el mínimo de velas del motor."""
    import pandas as pd

    missing = 120 - len(frame)
    last = frame.iloc[-1].to_dict()
    index = pd.date_range(frame.index[-1], periods=missing + 1, freq="1h", tz="UTC")[1:]
    return pd.concat([frame, pd.DataFrame([last] * missing, index=index)])


def test_take_profit_hits_at_the_requested_ratio(gold_like):
    opens = [100.0, 100.0, 100.0, 111.0]
    highs = [100.5, 100.5, 112.0, 111.5]
    lows = [99.5, 99.5, 100.0, 110.5]
    closes = [100.0, 100.0, 111.0, 111.0]
    frame = _pad(make_frame(opens, highs, lows, closes))
    trade = run_backtest(frame, _strategy(5, rr=2), gold_like).trades[0]
    assert trade.exit_reason == "take_profit"
    assert trade.r_multiple == pytest.approx(2.0)


def test_too_small_account_skips_the_entry(gold_like):
    frame = _uptrend()
    result = run_backtest(frame, _strategy(1000), gold_like, initial_balance=100)
    assert result.trades == []
    assert result.skipped_entries > 0


def test_metrics_on_empty_and_basic_cases(free_instrument):
    frame = _uptrend()
    result = run_backtest(frame, _strategy(10), free_instrument)
    metrics = compute_metrics(result.trades, result.equity)
    assert metrics.trades == 1
    assert metrics.win_rate_pct == 100.0
    assert metrics.profit_factor is None
    assert metrics.return_pct > 0
    empty = compute_metrics([], result.equity.iloc[:0])
    assert empty.trades == 0 and empty.max_drawdown_pct == 0.0
