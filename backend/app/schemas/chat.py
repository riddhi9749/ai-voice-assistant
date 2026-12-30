from typing import Annotated, Literal

from pydantic import Field, StringConstraints, field_validator

from app.schemas.base import CamelModel

MAX_MESSAGE_LENGTH = 4000
MAX_HISTORY_MESSAGES = 20
MAX_HISTORY_CONTENT_LENGTH = 40_000


class ChatMessage(CamelModel):
    role: Literal["user", "assistant"]
    content: Annotated[
        str,
        StringConstraints(strip_whitespace=True, min_length=1, max_length=MAX_HISTORY_CONTENT_LENGTH),
    ]


class ChatRequest(CamelModel):
    message: str
    history: list[ChatMessage] = Field(default_factory=list, max_length=MAX_HISTORY_MESSAGES)

    @field_validator("message")
    @classmethod
    def check_message(cls, value: str) -> str:
        message = value.strip()
        if not message:
            raise ValueError("Type a question first")
        if len(message) > MAX_MESSAGE_LENGTH:
            raise ValueError(f"Use at most {MAX_MESSAGE_LENGTH} characters in your question")
        return message


class ChatResponse(CamelModel):
    response: str
