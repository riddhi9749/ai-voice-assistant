from app.core.config import get_settings
from app.core.security import create_access_token
from app.models.user import User
from app.schemas.auth import AuthResponse, LoginRequest, RegisterRequest
from app.schemas.user import UserResponse
from app.services import auth_service


def _build_auth_response(user: User) -> AuthResponse:
    return AuthResponse(
        access_token=create_access_token(user.id),
        expires_in=get_settings().access_token_expire_minutes * 60,
        user=UserResponse.model_validate(user),
    )


def register(payload: RegisterRequest) -> AuthResponse:
    return _build_auth_response(auth_service.register(payload))


def login(payload: LoginRequest) -> AuthResponse:
    return _build_auth_response(auth_service.authenticate(payload))


def get_profile(user: User) -> UserResponse:
    return UserResponse.model_validate(user)
