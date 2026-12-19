"""Lector de velas desde archivos CSV (por ejemplo, exportados del MT5)."""

from pathlib import Path

import pandas as pd

from tradinglab.domain.errors import DataError


class CsvMarketDataProvider:
    name = "csv"
    is_synthetic = False

    def __init__(self, data_dir: Path, max_bars: int = 200_000) -> None:
        self._dir = data_dir
        self._max_bars = max_bars

    def _path(self, symbol: str, timeframe: str) -> Path:
        return self._dir / f"{symbol.upper()}_{timeframe.upper()}.csv"

    def has(self, symbol: str, timeframe: str) -> bool:
        return self._path(symbol, timeframe).is_file()

    def load(self, symbol: str, timeframe: str) -> pd.DataFrame:
        path = self._path(symbol, timeframe)
        if not path.is_file():
            raise DataError(f"No existe el archivo de datos: {path.name}")
        raw = pd.read_csv(path, sep=None, engine="python")
        raw.columns = [str(c).strip().strip("<>").lower() for c in raw.columns]

        if {"date", "time"} <= set(raw.columns):
            dates = raw["date"].astype(str).str.replace(".", "-", regex=False)
            stamps = pd.to_datetime(dates + " " + raw["time"].astype(str), utc=True)
        else:
            column = next((c for c in ("datetime", "time", "date") if c in raw.columns), None)
            if column is None:
                raise DataError("El CSV necesita una columna de fecha (time, datetime o date).")
            stamps = pd.to_datetime(raw[column], utc=True)

        missing = [c for c in ("open", "high", "low", "close") if c not in raw.columns]
        if missing:
            raise DataError(f"Faltan columnas en el CSV: {', '.join(missing)}")

        frame = raw[["open", "high", "low", "close"]].astype(float)
        frame["volume"] = raw["volume"] if "volume" in raw.columns else 1.0
        frame.index = pd.DatetimeIndex(stamps)
        frame = frame[~frame.index.duplicated()].sort_index().dropna()
        return frame.tail(self._max_bars)
