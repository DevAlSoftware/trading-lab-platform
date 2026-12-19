"""Indicadores técnicos: funciones puras que reciben datos y devuelven una serie.

Para agregar uno nuevo: escribir la función y registrarla en _REGISTRY
(y sumar su nombre al tipo IndicatorName en rules.py).
"""

from collections.abc import Callable

import pandas as pd


def sma(series: pd.Series, period: int) -> pd.Series:
    return series.rolling(period, min_periods=period).mean()


def ema(series: pd.Series, period: int) -> pd.Series:
    return series.ewm(span=period, adjust=False, min_periods=period).mean()


def rsi(series: pd.Series, period: int) -> pd.Series:
    delta = series.diff()
    gain = delta.clip(lower=0.0)
    loss = -delta.clip(upper=0.0)
    avg_gain = gain.ewm(alpha=1 / period, adjust=False, min_periods=period).mean()
    avg_loss = loss.ewm(alpha=1 / period, adjust=False, min_periods=period).mean()
    value = 100 - 100 / (1 + avg_gain / avg_loss)
    return value.where(avg_loss != 0, 100.0).where(avg_gain.notna())


def atr(frame: pd.DataFrame, period: int) -> pd.Series:
    prev_close = frame["close"].shift(1)
    true_range = pd.concat(
        [
            frame["high"] - frame["low"],
            (frame["high"] - prev_close).abs(),
            (frame["low"] - prev_close).abs(),
        ],
        axis=1,
    ).max(axis=1)
    return true_range.ewm(alpha=1 / period, adjust=False, min_periods=period).mean()


def _sma(frame: pd.DataFrame, period: int, source: str) -> pd.Series:
    return sma(frame[source], period)


def _ema(frame: pd.DataFrame, period: int, source: str) -> pd.Series:
    return ema(frame[source], period)


def _rsi(frame: pd.DataFrame, period: int, source: str) -> pd.Series:
    return rsi(frame[source], period)


def _atr(frame: pd.DataFrame, period: int, source: str) -> pd.Series:
    return atr(frame, period)


_REGISTRY: dict[str, Callable[[pd.DataFrame, int, str], pd.Series]] = {
    "sma": _sma,
    "ema": _ema,
    "rsi": _rsi,
    "atr": _atr,
}


def compute(name: str, frame: pd.DataFrame, period: int, source: str = "close") -> pd.Series:
    return _REGISTRY[name](frame, period, source)


def available_indicators() -> list[str]:
    return sorted(_REGISTRY)
