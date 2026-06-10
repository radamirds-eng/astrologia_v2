from fastapi import APIRouter
from pydantic import BaseModel

from app.core.config import settings

router = APIRouter(tags=["miniapp"])


class MiniAppReadinessFeatures(BaseModel):
    generation: bool
    real_astro_engine: bool
    mock_ai: bool
    openai_ai: bool
    json_storage: bool
    payments: bool
    telegram_runtime: bool


class MiniAppReadinessResponse(BaseModel):
    status: str
    api_version: str
    features: MiniAppReadinessFeatures


@router.get("/api/miniapp/readiness", response_model=MiniAppReadinessResponse)
def miniapp_readiness() -> MiniAppReadinessResponse:
    return MiniAppReadinessResponse(
        status="ready",
        api_version=settings.api_version,
        features=MiniAppReadinessFeatures(
            generation=True,
            real_astro_engine=True,
            mock_ai=True,
            openai_ai=True,
            json_storage=True,
            payments=False,
            telegram_runtime=False,
        ),
    )
