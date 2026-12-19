"""Datos sintéticos reproducibles: solo para demos y pruebas, nunca para evaluar estrategias."""

import zlib

import numpy as np
import pandas as pd

_START_PRICE = {"XAUUSD": 1900.0, "NAS100": 15000.0}
_FREQ = {"M5": "5min", "M15": "15min", "M30": "30min", "H1": "1h", "H4": "4h", "D1": "1D"}
_VOLATILITY = {"M5": 0.0003, "M15": 0.0005, "M30": 0.0007, "H1": 0.001, "H4": 0.002, "D1": 0.008}


class SyntheticMarketDataProvider:
    name = "synthetic"
    is_synthetic = True

    def __init__(self, bars: int = 20_000) -> None:
        self._bars = bars

    def load(self, symbol: str, timeframe: str) -> pd.DataFrame:
        rng = np.random.default_rng(zlib.crc32(f"{symbol}-{timeframe}".encode()))
        vol = _VOLATILITY[timeframe]
        start = _START_PRICE.get(symbol, 100.0)
        returns = rng.normal(0.00002, vol, self._bars)
        closes = start * np.exp(np.cumsum(returns))
        opens = np.concatenate([[start], closes[:-1]])
        highs = np.maximum(opens, closes) * (1 + np.abs(rng.normal(0, vol * 0.5, self._bars)))
        lows = np.minimum(opens, closes) * (1 - np.abs(rng.normal(0, vol * 0.5, self._bars)))
        index = pd.date_range("2020-01-01", periods=self._bars, freq=_FREQ[timeframe], tz="UTC")
        return pd.DataFrame(
            {"open": opens, "high": highs, "low": lows, "close": closes, "volume": 1.0},
            index=index,
        )
