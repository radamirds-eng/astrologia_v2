from fastapi import APIRouter

from app.modules.astro_engine import AstroCalculateRequest, AstroCalculateResponse, calculate_astro_data

router = APIRouter(prefix="/api/astro", tags=["astro"])


@router.post("/calculate", response_model=AstroCalculateResponse)
def calculate(payload: AstroCalculateRequest) -> AstroCalculateResponse:
    return calculate_astro_data(payload)
