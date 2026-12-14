"""Application configuration management.

This module centralizes environment-driven settings for database access,
API security, and operational model behavior.
"""

from __future__ import annotations

from functools import lru_cache

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application environment settings.

    The values are loaded from environment variables and can be overridden via
    a local `.env` file in development.
    """

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    app_name: str = Field(default="Pactolus Engine AI")
    app_env: str = Field(default="development")
    api_v1_prefix: str = Field(default="/api/v1")
    secret_key: SecretStr = Field(default=SecretStr("change-me-in-production"))
    algorithm: str = Field(default="HS256")
    access_token_expire_minutes: int = Field(default=60)
    database_url: str = Field(default="postgresql+asyncpg://pactolus:pactolus@db:5432/pactolus")
    redis_url: str = Field(default="redis://redis:6379/0")
    log_level: str = Field(default="INFO")
    cors_origins: str = Field(
        default="*",
        description="Comma-separated list of allowed browser origins, or * for any.",
    )
    xgboost_model_path: str = Field(default="models/xgb_credit_model.json")
    lightgbm_model_path: str = Field(default="models/lgbm_anomaly_model.txt")

    @property
    def jwt_secret(self) -> str:
        """Return the configured application secret as plain text."""
        return self.secret_key.get_secret_value()

    @property
    def cors_origin_list(self) -> list[str]:
        """Return the allowed CORS origins as a list."""
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    @property
    def is_development(self) -> bool:
        """Whether the application is running in a development environment."""
        return self.app_env.lower() in {"dev", "development"}


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return a cached settings singleton."""
    return Settings()


settings: Settings = get_settings()
