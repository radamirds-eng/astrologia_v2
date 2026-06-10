from fastapi import APIRouter

from app.modules.generations import GenerateRequest, GenerateResponse, GenerationRecord, generate_product, get_generation

router = APIRouter(tags=["generations"])


@router.post("/api/generate", response_model=GenerateResponse)
def generate(payload: GenerateRequest) -> GenerateResponse:
    return generate_product(payload)


@router.get("/api/generations/{generation_id}", response_model=GenerationRecord)
def generation_detail(generation_id: str) -> GenerationRecord:
    return get_generation(generation_id)
