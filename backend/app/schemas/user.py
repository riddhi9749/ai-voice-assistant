from datetime import datetime
from typing import Literal

from app.schemas.base import CamelModel

Language = Literal["en", "hi", "bn"]


class UserResponse(CamelModel):
    id: str
    name: str
    email: str
    language: Language
    created_at: datetime
    updated_at: datetime
