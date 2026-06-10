from app.core.config import settings
from app.core.errors import AppError
from app.modules.astro_engine.dev_engine import calculate_dev_astro_data
from app.modules.astro_engine.real_engine import calculate_real_astro_data
from app.modules.astro_engine.schemas import AstroCalculateRequest, AstroCalculateResponse


def calculate_astro_data(payload: AstroCalculateRequest) -> AstroCalculateResponse:
    if settings.astro_engine_mode == "dev":
        return calculate_dev_astro_data(payload)
    if settings.astro_engine_mode == "real":
        return calculate_real_astro_data(payload)
    raise AppError("ASTRO_CALCULATION_FAILED", "Unsupported astro engine mode", 500)
