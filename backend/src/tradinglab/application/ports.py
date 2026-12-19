"""Puertos: contratos que la infraestructura debe cumplir (inversión de dependencias)."""

from typing import Protocol

import pandas as pd


class MarketDataProvider(Protocol):
    name: str
    is_synthetic: bool

    def load(self, symbol: str, timeframe: str) -> pd.DataFrame:
        """Velas con índice de fechas (UTC) y columnas open, high, low, close, volume."""
        ...
