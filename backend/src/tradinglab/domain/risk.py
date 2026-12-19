"""Gestión de riesgo: tamaño de posición. Aquí vivirá también el guardián de psicotrading."""

import math

from tradinglab.domain.instruments import Instrument


def size_position(risk_amount: float, risk_distance: float, instrument: Instrument) -> float:
    """Lotes para que perder `risk_distance` (precio) cueste como máximo `risk_amount`.

    Devuelve 0.0 si el resultado no alcanza el lote mínimo del instrumento.
    """
    if risk_amount <= 0 or risk_distance <= 0:
        return 0.0
    raw = risk_amount / (risk_distance * instrument.contract_size)
    steps = math.floor(raw / instrument.lot_step + 1e-9)
    lots = round(steps * instrument.lot_step, 8)
    return lots if lots >= instrument.min_lot else 0.0
