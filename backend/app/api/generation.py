from fastapi import APIRouter, Query

from app.modules.generations import (
    GenerateRequest,
    GenerateResponse,
    GenerationListResponse,
    GenerationRecord,
    generate_product,
    get_generation,
    list_generations,
)

router = APIRouter(tags=["generations"])


@router.post("/api/generate", response_model=GenerateResponse)
def generate(payload: GenerateRequest) -> GenerateResponse:
    return generate_product(payload)


@router.get("/api/generations", response_model=GenerationListResponse)
def generations_list(limit: int = Query(default=50, ge=1, le=200)) -> GenerationListResponse:
    return list_generations(limit=limit)


@router.get("/api/generations/{generation_id}", response_model=GenerationRecord)
def generation_detail(generation_id: str) -> GenerationRecord:
    return get_generation(generation_id)
