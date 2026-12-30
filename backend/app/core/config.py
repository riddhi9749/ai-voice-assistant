import os
import secrets
from functools import lru_cache
from pathlib import Path
from typing import Literal

from dotenv import load_dotenv
from pydantic import BaseModel, ConfigDict, Field, model_validator

BASE_DIR = Path(__file__).resolve().parents[2]
MIN_SECRET_LENGTH = 32


class Settings(BaseModel):
    model_config = ConfigDict(hide_input_in_errors=True)

    app_name: str = "SchemeSathi API"
    app_version: str = "0.3.0"
    environment: Literal["development", "production"] = "development"
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR"] = "INFO"
    api_v1_prefix: str = "/api/v1"

    mongodb_uri: str = "mongodb://localhost:27017"
    mongodb_db_name: str = "ai_voice_assistant"

    jwt_secret_key: str = Field(default="", repr=False)
    jwt_algorithm: Literal["HS256", "HS384", "HS512"] = "HS256"
    access_token_expire_minutes: int = Field(default=1440, gt=0)
    uses_temporary_secret: bool = False

    bcrypt_rounds: int = Field(default=12, ge=10, le=16)

    google_api_key: str = Field(default="", repr=False)
    gemini_model: str = "gemini-3.5-flash-lite"

    cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]

    @property
    def is_production(self) -> bool:
        return self.environment == "production"

    @model_validator(mode="after")
    def check_secret(self) -> "Settings":
        if not self.jwt_secret_key and not self.is_production:
            self.jwt_secret_key = secrets.token_urlsafe(48)
            self.uses_temporary_secret = True
        if len(self.jwt_secret_key) < MIN_SECRET_LENGTH:
            raise ValueError(f"JWT_SECRET_KEY must be at least {MIN_SECRET_LENGTH} characters long")
        return self


ENV_FIELDS = (
    "app_name",
    "environment",
    "log_level",
    "mongodb_uri",
    "mongodb_db_name",
    "jwt_secret_key",
    "jwt_algorithm",
    "access_token_expire_minutes",
    "bcrypt_rounds",
    "google_api_key",
    "gemini_model",
    "cors_origins",
)


@lru_cache
def get_settings() -> Settings:
    load_dotenv(BASE_DIR / ".env")
    values: dict[str, object] = {}
    for field in ENV_FIELDS:
        value = os.getenv(field.upper(), "").strip()
        if value:
            values[field] = value
    if "cors_origins" in values:
        origins = str(values["cors_origins"]).split(",")
        values["cors_origins"] = [origin.strip().rstrip("/") for origin in origins if origin.strip()]
    return Settings(**values)
