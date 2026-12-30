import logging
from collections.abc import Sequence

import httpx2
from google.genai import errors, types

from app.core.config import get_settings
from app.core.gemini import GENERATION_CONFIG, get_gemini_client
from app.schemas.chat import ChatMessage
from app.utils.exceptions import (
    AppError,
    BadGatewayError,
    GatewayTimeoutError,
    ServiceUnavailableError,
    TooManyRequestsError,
    UnprocessableError,
)

logger = logging.getLogger(__name__)

GEMINI_ROLES = {"user": "user", "assistant": "model"}
BLOCKED_FINISH_REASONS = {
    types.FinishReason.SAFETY,
    types.FinishReason.RECITATION,
    types.FinishReason.BLOCKLIST,
    types.FinishReason.PROHIBITED_CONTENT,
    types.FinishReason.SPII,
}

BUSY_MESSAGE = "The assistant is busy right now. Please try again in a minute."
TIMEOUT_MESSAGE = "The assistant took too long to answer. Please try again."
UNREACHABLE_MESSAGE = "The assistant could not be reached. Please try again in a few minutes."
QUOTA_MESSAGE = "The assistant has reached its question limit. Please wait a minute and try again."
BLOCKED_MESSAGE = "The assistant cannot answer this question. Try asking it in a different way."
EMPTY_MESSAGE = "The assistant did not return an answer. Please try again."
SETUP_MESSAGE = "The assistant is not available right now. Please try again later."


def _setup_error(development_hint: str) -> AppError:
    logger.error("Gemini setup problem: %s", development_hint)
    return ServiceUnavailableError(SETUP_MESSAGE if get_settings().is_production else development_hint)


def _build_contents(message: str, history: Sequence[ChatMessage]) -> list[types.Content]:
    first_question = next((index for index, item in enumerate(history) if item.role == "user"), len(history))
    turns = [(GEMINI_ROLES[item.role], item.content) for item in history[first_question:]]
    turns.append(("user", message))
    return [types.Content(role=role, parts=[types.Part(text=text)]) for role, text in turns]


def _is_key_error(exc: errors.APIError) -> bool:
    return exc.code in (401, 403) or "API_KEY_INVALID" in str(exc.details)


def _translate_api_error(exc: errors.APIError) -> AppError:
    if _is_key_error(exc):
        return _setup_error("Gemini rejected the API key. Check GOOGLE_API_KEY in backend/.env and restart the server.")
    if exc.code == 404:
        return _setup_error("The Gemini model was not found. Check GEMINI_MODEL in backend/.env and restart the server.")

    logger.error("Gemini API error %s %s: %s", exc.code, exc.status, exc.message)
    if exc.code == 429:
        return TooManyRequestsError(QUOTA_MESSAGE)
    if exc.code in (408, 504):
        return GatewayTimeoutError(TIMEOUT_MESSAGE)
    if exc.code in (503, 529):
        return ServiceUnavailableError(BUSY_MESSAGE)
    return BadGatewayError(UNREACHABLE_MESSAGE)


def _extract_text(result: types.GenerateContentResponse) -> str:
    candidate = result.candidates[0] if result.candidates else None
    finish_reason = candidate.finish_reason if candidate else None
    is_prompt_blocked = bool(result.prompt_feedback and result.prompt_feedback.block_reason)
    if is_prompt_blocked or finish_reason in BLOCKED_FINISH_REASONS:
        logger.warning("Gemini blocked a reply, finish reason: %s", finish_reason)
        raise UnprocessableError(BLOCKED_MESSAGE)

    text = (result.text or "").strip()
    if not text:
        logger.error("Gemini returned an empty reply, finish reason: %s", finish_reason)
        raise BadGatewayError(EMPTY_MESSAGE)
    return text


def generate_reply(message: str, history: Sequence[ChatMessage] = ()) -> str:
    settings = get_settings()
    if not settings.google_api_key:
        raise _setup_error("GOOGLE_API_KEY is not set. Add it to backend/.env and restart the server.")

    try:
        result = get_gemini_client().models.generate_content(
            model=settings.gemini_model,
            contents=_build_contents(message, history),
            config=GENERATION_CONFIG,
        )
    except errors.APIError as exc:
        raise _translate_api_error(exc) from exc
    except httpx2.TimeoutException as exc:
        logger.error("Gemini request timed out: %s", exc)
        raise GatewayTimeoutError(TIMEOUT_MESSAGE) from exc
    except httpx2.HTTPError as exc:
        logger.error("Gemini could not be reached: %s", exc)
        raise BadGatewayError(UNREACHABLE_MESSAGE) from exc
    return _extract_text(result)
