"""Modelo de estrategia: lo que el usuario define en la plataforma."""

from typing import Literal

from pydantic import BaseModel, Field, model_validator

from tradinglab.domain.rules import Node


class StopLoss(BaseModel):
    type: Literal["points", "atr"]
    value: float = Field(gt=0, description="Distancia en puntos, o múltiplo del ATR")
    period: int = Field(default=14, ge=1, le=200, description="Periodo del ATR (solo type=atr)")


class TakeProfit(BaseModel):
    rr: float = Field(gt=0, le=20, description="Relación beneficio/riesgo respecto al stop")


class Strategy(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    direction: Literal["long", "short", "both"] = "long"
    entry_long: Node | None = None
    entry_short: Node | None = None
    exit_long: Node | None = None
    exit_short: Node | None = None
    stop_loss: StopLoss
    take_profit: TakeProfit | None = None
    # Tope de 5 %: protege al usuario principiante de arriesgar de más por operación.
    risk_per_trade_pct: float = Field(default=1.0, gt=0, le=5.0)

    @model_validator(mode="after")
    def _entries_match_direction(self) -> "Strategy":
        if self.direction in ("long", "both") and self.entry_long is None:
            raise ValueError("Falta 'entry_long' para operar en largo.")
        if self.direction in ("short", "both") and self.entry_short is None:
            raise ValueError("Falta 'entry_short' para operar en corto.")
        return self
