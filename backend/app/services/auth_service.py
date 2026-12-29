import secrets
from functools import lru_cache

from app.core.security import hash_password, verify_password
from app.models.user import User
from app.schemas.auth import LoginRequest, RegisterRequest
from app.services import user_service
from app.utils.exceptions import UnauthorizedError


@lru_cache(maxsize=1)
def _unknown_user_hash() -> str:
    return hash_password(secrets.token_urlsafe(16))


def register(payload: RegisterRequest) -> User:
    return user_service.create(
        name=payload.name,
        email=payload.email,
        hashed_password=hash_password(payload.password),
        language=payload.language,
    )


def authenticate(payload: LoginRequest) -> User:
    user = user_service.find_by_email(payload.email)
    hashed_password = user.password if user else _unknown_user_hash()
    password_matches = verify_password(payload.password, hashed_password)
    if user is None or not password_matches:
        raise UnauthorizedError("The email or password is incorrect.")
    return user
