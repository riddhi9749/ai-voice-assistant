from fastapi import APIRouter, status

from app.controllers import auth_controller
from app.middleware.auth import CurrentUser
from app.schemas.auth import AuthResponse, LoginRequest, RegisterRequest
from app.schemas.user import UserResponse

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest) -> AuthResponse:
    return auth_controller.register(payload)


@router.post("/login", response_model=AuthResponse)
def login(payload: LoginRequest) -> AuthResponse:
    return auth_controller.login(payload)


@router.get("/profile", response_model=UserResponse)
def get_profile(user: CurrentUser) -> UserResponse:
    return auth_controller.get_profile(user)
