"""Punto de entrada de la API."""

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from tradinglab.api.routes import router
from tradinglab.config import get_settings
from tradinglab.domain.errors import (
    DataError,
    DomainError,
    InvalidStrategyError,
    UnknownInstrumentError,
)


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(title=settings.app_name, version="0.1.0")
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.include_router(router)

    @app.exception_handler(DomainError)
    async def domain_error_handler(_: Request, exc: DomainError) -> JSONResponse:
        if isinstance(exc, UnknownInstrumentError):
            status = 404
        elif isinstance(exc, DataError | InvalidStrategyError):
            status = 422
        else:
            status = 400
        return JSONResponse(status_code=status, content={"detail": str(exc)})

    return app


app = create_app()
