"""Objetos de entrada y salida de los casos de uso (los usa también la API)."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

from tradinglab.domain.strategy import Strategy

Timeframe = Literal["M5", "M15", "M30", "H1", "H4", "D1"]
DataSource = Literal["auto", "csv", "synthetic"]

DISCLAIMER = (
    "Herramienta educativa. Los resultados pasados no garantizan resultados futuros y esto "
    "no es asesoría de inversión. Operar en mercados apalancados implica riesgo de pérdida."
)


class BacktestRequest(BaseModel):
    symbol: str = Field(examples=["XAUUSD"])
    timeframe: Timeframe = "H1"
    strategy: Strategy
    initial_balance: float = Field(default=10_000.0, gt=0, le=10_000_000)
    oos_fraction: float = Field(
        default=0.3,
        ge=0.0,
        lt=0.9,
        description="Fracción final de los datos reservada para validar",
    )
    data_source: DataSource = "auto"


class MetricsDTO(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    trades: int
    net_profit: float
    return_pct: float
    win_rate_pct: float
    profit_factor: float | None
    avg_win: float
    avg_loss: float
    expectancy: float
    expectancy_r: float
    max_drawdown_pct: float
    longest_losing_streak: int


class TradeDTO(BaseModel):
    side: Literal["long", "short"]
    segment: Literal["in_sample", "out_of_sample"]
    entry_time: datetime
    exit_time: datetime
    entry_price: float
    exit_price: float
    lots: float
    pnl: float
    r_multiple: float
    exit_reason: str


class EquityPointDTO(BaseModel):
    time: datetime
    equity: float


class BacktestReport(BaseModel):
    symbol: str
    timeframe: Timeframe
    data_source: str
    bars: int
    start: datetime
    end: datetime
    in_sample: MetricsDTO
    out_of_sample: MetricsDTO | None
    buy_and_hold_return_pct: float
    equity_curve: list[EquityPointDTO]
    trades: list[TradeDTO]
    warnings: list[str]
    disclaimer: str = DISCLAIMER
