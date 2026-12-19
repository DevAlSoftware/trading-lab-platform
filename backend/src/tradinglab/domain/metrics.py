"""Métricas de desempeño de una estrategia."""

from dataclasses import dataclass

import numpy as np
import pandas as pd

from tradinglab.domain.backtest import Trade


@dataclass(frozen=True, slots=True)
class Metrics:
    trades: int
    net_profit: float
    return_pct: float
    win_rate_pct: float
    profit_factor: float | None  # None si no hubo operaciones perdedoras
    avg_win: float
    avg_loss: float
    expectancy: float  # ganancia promedio por operación
    expectancy_r: float  # igual, medida en múltiplos del riesgo (R)
    max_drawdown_pct: float
    longest_losing_streak: int


def _longest_losing_streak(pnls: np.ndarray) -> int:
    longest = current = 0
    for value in pnls:
        current = current + 1 if value < 0 else 0
        longest = max(longest, current)
    return longest


def compute_metrics(trades: list[Trade], equity: pd.Series) -> Metrics:
    pnls = np.array([t.pnl for t in trades], dtype=float)
    r_values = np.array([t.r_multiple for t in trades], dtype=float)
    wins = pnls[pnls > 0]
    losses = pnls[pnls < 0]
    gross_loss = float(-losses.sum())

    if len(equity) > 0:
        start, end = float(equity.iloc[0]), float(equity.iloc[-1])
        drawdown = (equity / equity.cummax() - 1.0) * 100
        max_dd = float(-drawdown.min())
    else:
        start = end = max_dd = 0.0

    return Metrics(
        trades=len(trades),
        net_profit=float(pnls.sum()) if len(pnls) else 0.0,
        return_pct=(end / start - 1) * 100 if start else 0.0,
        win_rate_pct=float(len(wins) / len(pnls) * 100) if len(pnls) else 0.0,
        profit_factor=float(wins.sum() / gross_loss) if gross_loss > 0 else None,
        avg_win=float(wins.mean()) if len(wins) else 0.0,
        avg_loss=float(losses.mean()) if len(losses) else 0.0,
        expectancy=float(pnls.mean()) if len(pnls) else 0.0,
        expectancy_r=float(r_values.mean()) if len(r_values) else 0.0,
        max_drawdown_pct=max_dd,
        longest_losing_streak=_longest_losing_streak(pnls),
    )
