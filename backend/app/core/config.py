from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = Field(default="SmartSaver API")
    api_v1_prefix: str = Field(default="")
    environment: str = Field(default="development")
    log_level: str = Field(default="INFO")

    mongodb_uri: str = Field(default="mongodb://localhost:27017")
    mongodb_db_name: str = Field(default="smartsaver")

    alerts_from_email: str | None = Field(default=None)
    alerts_smtp_host: str | None = Field(default=None)
    alerts_smtp_port: int = Field(default=587)
    alerts_smtp_username: str | None = Field(default=None)
    alerts_smtp_password: str | None = Field(default=None)
    alerts_smtp_use_tls: bool = Field(default=True)


@lru_cache
def get_settings() -> Settings:
    return Settings()
