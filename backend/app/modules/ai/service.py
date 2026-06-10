from app.core.config import settings
from app.core.errors import AppError
from app.modules.ai.providers import MockAIProvider, OpenAIProvider


def generate_text(*, prompt: str, product_type: str, user_name: str) -> str:
    if settings.ai_provider == "mock":
        return MockAIProvider().generate(prompt=prompt, product_type=product_type, user_name=user_name)
    if settings.ai_provider == "openai":
        return OpenAIProvider().generate(prompt=prompt, product_type=product_type, user_name=user_name)
    raise AppError("AI_GENERATION_FAILED", "Unsupported AI_PROVIDER", 500)
