"""Configuración de la aplicación (variables de entorno con prefijo TL_)."""

from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="TL_", env_file=".env", extra="ignore")

    app_name: str = "Trading Lab API"
    data_dir: Path = Path("data")
    max_bars: int = 200_000
    cors_origins: list[str] = ["http://localhost:3000"]


@lru_cache
def get_settings() -> Settings:
    return Settings()
