import json
from urllib import error, request

from app.core.config import settings
from app.core.errors import AppError


class MockAIProvider:
    def generate(self, *, prompt: str, product_type: str, user_name: str) -> str:
        return (
            f"[MOCK_AI] Product '{product_type}' reading for {user_name}.\n"
            f"Prompt length: {len(prompt)}.\n"
            f"This is deterministic development output."
        )


class OpenAIProvider:
    endpoint = "https://api.openai.com/v1/responses"

    def generate(self, *, prompt: str, product_type: str, user_name: str) -> str:
        if not settings.openai_api_key:
            raise AppError("AI_GENERATION_FAILED", "OPENAI_API_KEY is not configured", 500)

        payload = json.dumps(
            {
                "model": settings.openai_model,
                "input": [
                    {
                        "role": "system",
                        "content": [
                            {
                                "type": "input_text",
                                "text": "Generate astrology product copy from the provided backend prompt.",
                            }
                        ],
                    },
                    {
                        "role": "user",
                        "content": [{"type": "input_text", "text": prompt}],
                    },
                ],
            }
        ).encode("utf-8")
        req = request.Request(
            self.endpoint,
            data=payload,
            headers={
                "Authorization": f"Bearer {settings.openai_api_key}",
                "Content-Type": "application/json",
            },
            method="POST",
        )

        try:
            with request.urlopen(req, timeout=60) as response:
                body = json.loads(response.read().decode("utf-8"))
        except error.HTTPError as exc:
            message = exc.read().decode("utf-8", errors="ignore")
            raise AppError("AI_GENERATION_FAILED", f"OpenAI request failed: {message}", 502) from exc
        except error.URLError as exc:
            raise AppError("AI_GENERATION_FAILED", "OpenAI request could not be completed", 502) from exc

        output_items = body.get("output", [])
        for item in output_items:
            for content in item.get("content", []):
                text = content.get("text")
                if text:
                    return text

        raise AppError("AI_GENERATION_FAILED", "OpenAI response did not contain text output", 502)
