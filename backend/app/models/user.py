from dataclasses import dataclass
from datetime import datetime
from typing import Any


@dataclass(frozen=True, slots=True)
class User:
    id: str
    name: str
    email: str
    password: str
    language: str
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_document(cls, document: dict[str, Any]) -> "User":
        return cls(
            id=str(document["_id"]),
            name=document["name"],
            email=document["email"],
            password=document["password"],
            language=document.get("language", "en"),
            created_at=document["createdAt"],
            updated_at=document["updatedAt"],
        )
