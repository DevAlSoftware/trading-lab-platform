"""Errores del dominio. La capa API los traduce a respuestas HTTP."""


class DomainError(Exception):
    """Base de los errores de negocio."""


class UnknownInstrumentError(DomainError):
    """El instrumento pedido no existe."""


class InvalidStrategyError(DomainError):
    """La estrategia no se puede ejecutar."""


class DataError(DomainError):
    """Los datos de mercado faltan o son inválidos."""
