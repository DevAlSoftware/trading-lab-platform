"""Endpoints HTTP. Sin lógica de negocio: solo traducen entre HTTP y los casos de uso."""

from typing import Annotated

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from tradinglab.application.backtest_service import run_backtest_use_case
from tradinglab.application.dto import DISCLAIMER, BacktestReport, BacktestRequest
from tradinglab.config import Settings, get_settings
from tradinglab.domain.indicators import available_indicators
from tradinglab.domain.instruments import get_instrument, list_instruments
from tradinglab.infrastructure.data.factory import build_provider

router = APIRouter()
SettingsDep = Annotated[Settings, Depends(get_settings)]


class InstrumentDTO(BaseModel):
    symbol: str
    name: str
    spread: float
    slippage: float
    commission_per_lot: float
    min_lot: float
    note: str = "Costos de ejemplo: calibrar con el bróker real antes de publicar resultados."


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/instruments", response_model=list[InstrumentDTO])
def instruments() -> list[InstrumentDTO]:
    return [InstrumentDTO(**vars_of(i)) for i in list_instruments()]


@router.get("/indicators")
def indicators() -> dict[str, list[str] | str]:
    return {"indicators": available_indicators(), "disclaimer": DISCLAIMER}


@router.post("/backtests/run", response_model=BacktestReport)
def run_backtest(request: BacktestRequest, settings: SettingsDep) -> BacktestReport:
    instrument = get_instrument(request.symbol)
    provider = build_provider(
        request.data_source,
        settings.data_dir,
        settings.max_bars,
        instrument.symbol,
        request.timeframe,
    )
    return run_backtest_use_case(request, provider)


def vars_of(instrument) -> dict:  # noqa: ANN001
    return {
        "symbol": instrument.symbol,
        "name": instrument.name,
        "spread": instrument.spread,
        "slippage": instrument.slippage,
        "commission_per_lot": instrument.commission_per_lot,
        "min_lot": instrument.min_lot,
    }
