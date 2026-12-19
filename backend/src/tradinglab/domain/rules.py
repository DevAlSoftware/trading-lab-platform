"""Lenguaje de reglas (DSL): describe condiciones de entrada y salida como datos JSON.

El mismo lenguaje sirve para el backtesting, las alertas en vivo y el guardián de
psicotrading, así que no hay que reescribir nada cuando se sumen esas funciones.
"""

import operator
from functools import reduce
from typing import Annotated, Literal, Union

import numpy as np
import pandas as pd
from pydantic import BaseModel, Field, model_validator

from tradinglab.domain import indicators

PriceField = Literal["open", "high", "low", "close"]
IndicatorName = Literal["sma", "ema", "rsi", "atr"]
Operator = Literal["gt", "gte", "lt", "lte", "crosses_above", "crosses_below"]


class IndicatorOperand(BaseModel):
    kind: Literal["indicator"]
    name: IndicatorName
    period: int = Field(ge=1, le=500)
    source: PriceField = "close"


class PriceOperand(BaseModel):
    kind: Literal["price"]
    field: PriceField = "close"


class ConstOperand(BaseModel):
    kind: Literal["const"]
    value: float


Operand = Annotated[
    Union[IndicatorOperand, PriceOperand, ConstOperand],  # noqa: UP007
    Field(discriminator="kind"),
]


class Condition(BaseModel):
    left: Operand
    op: Operator
    right: Operand


class Group(BaseModel):
    """Combina condiciones: `all` = todas deben cumplirse, `any` = alguna."""

    all: list[Union[Condition, "Group"]] | None = Field(default=None, min_length=1)  # noqa: UP007
    any: list[Union[Condition, "Group"]] | None = Field(default=None, min_length=1)  # noqa: UP007

    @model_validator(mode="after")
    def _exactly_one(self) -> "Group":
        if (self.all is None) == (self.any is None):
            raise ValueError("Un grupo debe tener 'all' o 'any' (solo uno de los dos).")
        return self


Group.model_rebuild()
Node = Union[Condition, Group]  # noqa: UP007


def _operand_series(operand: object, frame: pd.DataFrame, cache: dict[str, pd.Series]) -> pd.Series:
    key = operand.model_dump_json()  # type: ignore[attr-defined]
    if key in cache:
        return cache[key]
    if isinstance(operand, IndicatorOperand):
        series = indicators.compute(operand.name, frame, operand.period, operand.source)
    elif isinstance(operand, PriceOperand):
        series = frame[operand.field]
    else:
        series = pd.Series(operand.value, index=frame.index, dtype=float)  # type: ignore[attr-defined]
    cache[key] = series
    return series


def _compare(left: pd.Series, op: str, right: pd.Series) -> pd.Series:
    match op:
        case "gt":
            return left > right
        case "gte":
            return left >= right
        case "lt":
            return left < right
        case "lte":
            return left <= right
        case "crosses_above":
            return (left > right) & (left.shift(1) <= right.shift(1))
        case "crosses_below":
            return (left < right) & (left.shift(1) >= right.shift(1))
    raise ValueError(f"Operador desconocido: {op}")


def evaluate(
    node: Node, frame: pd.DataFrame, cache: dict[str, pd.Series] | None = None
) -> pd.Series:
    """Devuelve una serie booleana: True en las velas donde la regla se cumple."""
    cache = {} if cache is None else cache
    if isinstance(node, Condition):
        left = _operand_series(node.left, frame, cache)
        right = _operand_series(node.right, frame, cache)
        return _compare(left, node.op, right).fillna(False).astype(bool)
    use_all = node.all is not None
    children = node.all if use_all else node.any
    parts = [evaluate(child, frame, cache) for child in children or []]
    combined = reduce(operator.and_ if use_all else operator.or_, parts)
    return combined.astype(bool)


def empty_signal(length: int) -> np.ndarray:
    return np.zeros(length, dtype=bool)
