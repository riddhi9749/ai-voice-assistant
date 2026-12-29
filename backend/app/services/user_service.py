from datetime import datetime, timezone
from typing import Any

from bson import ObjectId
from pymongo.errors import DuplicateKeyError

from app.core.database import database
from app.models.user import User
from app.utils.exceptions import ConflictError


def _current_time() -> datetime:
    now = datetime.now(timezone.utc)
    return now.replace(microsecond=now.microsecond // 1000 * 1000)


def find_by_email(email: str) -> User | None:
    document = database.users().find_one({"email": email})
    return User.from_document(document) if document else None


def find_by_id(user_id: str) -> User | None:
    if not ObjectId.is_valid(user_id):
        return None
    document = database.users().find_one({"_id": ObjectId(user_id)})
    return User.from_document(document) if document else None


def create(*, name: str, email: str, hashed_password: str, language: str) -> User:
    now = _current_time()
    document: dict[str, Any] = {
        "name": name,
        "email": email,
        "password": hashed_password,
        "language": language,
        "createdAt": now,
        "updatedAt": now,
    }
    try:
        document["_id"] = database.users().insert_one(document).inserted_id
    except DuplicateKeyError as exc:
        raise ConflictError("An account with this email already exists. Log in instead.") from exc
    return User.from_document(document)
