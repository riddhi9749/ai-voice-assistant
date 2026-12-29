from typing import Annotated

from email_validator import EmailNotValidError, validate_email
from pydantic import AfterValidator, Field, field_validator

from app.core.security import MAX_PASSWORD_BYTES
from app.schemas.base import CamelModel
from app.schemas.user import Language, UserResponse

MIN_NAME_LENGTH = 2
MAX_NAME_LENGTH = 100
MIN_PASSWORD_LENGTH = 8


def normalize_email(value: str) -> str:
    try:
        return validate_email(value.strip(), check_deliverability=False).normalized.lower()
    except EmailNotValidError as exc:
        raise ValueError("Enter a valid email address, like name@example.com") from exc


Email = Annotated[str, AfterValidator(normalize_email)]


class RegisterRequest(CamelModel):
    name: str
    email: Email
    password: str = Field(repr=False)
    language: Language = "en"

    @field_validator("name")
    @classmethod
    def check_name(cls, value: str) -> str:
        name = " ".join(value.split())
        if len(name) < MIN_NAME_LENGTH:
            raise ValueError("Enter your full name")
        if len(name) > MAX_NAME_LENGTH:
            raise ValueError(f"Use at most {MAX_NAME_LENGTH} characters for your name")
        return name

    @field_validator("password")
    @classmethod
    def check_password(cls, value: str) -> str:
        if len(value) < MIN_PASSWORD_LENGTH:
            raise ValueError(f"Use at least {MIN_PASSWORD_LENGTH} characters in your password")
        if len(value.encode("utf-8")) > MAX_PASSWORD_BYTES:
            raise ValueError("Use a shorter password")
        has_letter = any(char.isascii() and char.isalpha() for char in value)
        has_digit = any(char.isascii() and char.isdigit() for char in value)
        if not (has_letter and has_digit):
            raise ValueError("Use at least one letter and one number in your password")
        return value


class LoginRequest(CamelModel):
    email: Email
    password: str = Field(repr=False)


class AuthResponse(CamelModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    user: UserResponse
