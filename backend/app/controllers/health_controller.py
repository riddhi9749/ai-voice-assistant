from app.core.config import get_settings
from app.core.database import database
from app.schemas.health import HealthResponse, RootResponse


def get_root() -> RootResponse:
    settings = get_settings()
    return RootResponse(name=settings.app_name, version=settings.app_version)


def get_health() -> HealthResponse:
    if database.ping():
        return HealthResponse(status="healthy", database="connected")
    return HealthResponse(status="unhealthy", database="disconnected")
