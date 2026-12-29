from typing import Literal

from app.schemas.base import CamelModel


class RootResponse(CamelModel):
    name: str
    version: str
    status: Literal["running"] = "running"


class HealthResponse(CamelModel):
    status: Literal["healthy", "unhealthy"]
    database: Literal["connected", "disconnected"]
