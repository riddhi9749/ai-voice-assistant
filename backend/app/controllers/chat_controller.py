from app.schemas.chat import ChatRequest, ChatResponse
from app.services import gemini_service


def send_message(payload: ChatRequest) -> ChatResponse:
    return ChatResponse(response=gemini_service.generate_reply(payload.message, payload.history))
