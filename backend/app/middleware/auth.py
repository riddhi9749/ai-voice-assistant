from typing import Annotated

from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.security import decode_access_token
from app.models.user import User
from app.services import user_service
from app.utils.exceptions import UnauthorizedError

bearer_scheme = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer_scheme)],
) -> User:
    if credentials is None:
        raise UnauthorizedError("Log in to continue.")

    user_id = decode_access_token(credentials.credentials)
    user = user_service.find_by_id(user_id) if user_id else None
    if user is None:
        raise UnauthorizedError("Your session has expired. Log in again.")
    return user


CurrentUser = Annotated[User, Depends(get_current_user)]
