import pandas as pd
import pytest

from tradinglab.domain.instruments import Instrument


def make_frame(opens, highs, lows, closes) -> pd.DataFrame:
    index = pd.date_range("2024-01-01", periods=len(closes), freq="1h", tz="UTC")
    return pd.DataFrame(
        {"open": opens, "high": highs, "low": lows, "close": closes, "volume": 1.0}, index=index
    )


@pytest.fixture
def free_instrument() -> Instrument:
    """Instrumento sin costos: permite verificar la matemática exacta."""
    return Instrument("TEST", "Prueba", 1.0, 0.01, 0.01, 0.0, 0.0, 0.0)


@pytest.fixture
def gold_like() -> Instrument:
    return Instrument("GOLD", "Tipo oro", 100.0, 0.01, 0.01, 0.0, 0.0, 0.0)


ALWAYS_LONG = {
    "left": {"kind": "price", "field": "close"},
    "op": "gt",
    "right": {"kind": "const", "value": 0},
}
