"""Instrumentos disponibles y sus costos de operación.

Los costos son valores de EJEMPLO. Antes de mostrar resultados a usuarios hay que
calibrarlos con los del bróker real (spread, comisión, deslizamiento, tamaño de contrato).
Para agregar un mercado nuevo basta con sumarlo a INSTRUMENTS.
"""

from dataclasses import dataclass

from tradinglab.domain.errors import UnknownInstrumentError


@dataclass(frozen=True, slots=True)
class Instrument:
    symbol: str
    name: str
    contract_size: float  # unidades por 1.0 lote
    min_lot: float
    lot_step: float
    spread: float  # en unidades de precio
    slippage: float  # en unidades de precio, por ejecución
    commission_per_lot: float = 0.0  # por lado, en moneda de la cuenta


INSTRUMENTS: dict[str, Instrument] = {
    "XAUUSD": Instrument(
        symbol="XAUUSD",
        name="Oro vs. dólar",
        contract_size=100.0,
        min_lot=0.01,
        lot_step=0.01,
        spread=0.30,
        slippage=0.05,
    ),
    "NAS100": Instrument(
        symbol="NAS100",
        name="Nasdaq 100 (CFD)",
        contract_size=1.0,
        min_lot=0.01,
        lot_step=0.01,
        spread=1.0,
        slippage=0.5,
    ),
}


def get_instrument(symbol: str) -> Instrument:
    try:
        return INSTRUMENTS[symbol.upper()]
    except KeyError as exc:
        raise UnknownInstrumentError(f"Instrumento no disponible: {symbol}") from exc


def list_instruments() -> list[Instrument]:
    return list(INSTRUMENTS.values())
