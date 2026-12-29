from fastapi import APIRouter, Response, status

from app.controllers import health_controller
from app.schemas.health import HealthResponse, RootResponse

router = APIRouter(tags=["System"])


@router.get("/", response_model=RootResponse)
def get_root() -> RootResponse:
    return health_controller.get_root()


@router.get("/health", response_model=HealthResponse)
def get_health(response: Response) -> HealthResponse:
    health = health_controller.get_health()
    if health.status == "unhealthy":
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
    return health
