"""Elige la fuente de datos según lo pedido por el usuario."""

from pathlib import Path

from tradinglab.application.ports import MarketDataProvider
from tradinglab.infrastructure.data.csv_provider import CsvMarketDataProvider
from tradinglab.infrastructure.data.synthetic import SyntheticMarketDataProvider


def build_provider(
    source: str, data_dir: Path, max_bars: int, symbol: str, timeframe: str
) -> MarketDataProvider:
    csv = CsvMarketDataProvider(data_dir, max_bars)
    if source == "csv":
        return csv
    if source == "synthetic":
        return SyntheticMarketDataProvider()
    return csv if csv.has(symbol, timeframe) else SyntheticMarketDataProvider()
