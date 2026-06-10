from uuid import uuid4

from app.modules.ai import generate_text
from app.modules.astro_engine import AstroCalculateRequest, calculate_astro_data
from app.modules.generations.schemas import GenerateRequest, GenerateResponse, GenerationRecord, UserData
from app.modules.prompts import build_prompt
from app.modules.storage import GenerationStore


def _build_prompt_variables(payload: GenerateRequest, astro_data: dict) -> dict[str, str]:
    return {
        "name": payload.name,
        "gender": payload.gender,
        "birth_date": payload.birth_date,
        "birth_time": payload.birth_time,
        "birth_city": payload.birth_city,
        "product_type": payload.product_type,
        "language": payload.language,
        "planet_positions": astro_data["planet_positions"],
        "houses": astro_data["houses"],
        "aspects": astro_data["aspects"],
        "additional_points": astro_data["additional_points"],
        "personal_request": payload.personal_request or "",
        "questionnaire_answers": ", ".join(payload.questionnaire_answers),
    }


def generate_product(payload: GenerateRequest, store: GenerationStore | None = None) -> GenerateResponse:
    generation_store = store or GenerationStore()
    astro_response = calculate_astro_data(
        AstroCalculateRequest(
            birth_date=payload.birth_date,
            birth_time=payload.birth_time,
            birth_city=payload.birth_city,
        )
    )
    astro_structured = astro_response.model_dump()
    astro_formatted = astro_response.formatted

    final_prompt, product = build_prompt(
        payload.product_type,
        _build_prompt_variables(payload, astro_structured),
    )
    generated_text = generate_text(
        prompt=final_prompt,
        product_type=payload.product_type,
        user_name=payload.name,
    )

    now = GenerationRecord.timestamp()
    record = GenerationRecord(
        id=str(uuid4()),
        status="completed",
        product_type=payload.product_type,
        user_data=UserData(
            name=payload.name,
            birth_date=payload.birth_date,
            birth_time=payload.birth_time,
            birth_city=payload.birth_city,
            gender=payload.gender,
            language=payload.language,
        ),
        astro_data_structured=astro_structured,
        astro_data_formatted=astro_formatted,
        prompt_file=f"prompts/{product.prompt_file}",
        example_files=[f"examples/{example_file}" for example_file in product.example_files],
        final_prompt=final_prompt,
        generated_text=generated_text,
        pdf_template_key=product.pdf_template_key,
        error=None,
        created_at=now,
        updated_at=now,
    )
    generation_store.save(record.model_dump())

    return GenerateResponse(
        generation_id=record.id,
        status=record.status,
        product_type=record.product_type,
        user_data=record.user_data,
        astro_data=record.astro_data_formatted,
        generated_text=record.generated_text,
        pdf_template_key=record.pdf_template_key,
    )


def get_generation(generation_id: str, store: GenerationStore | None = None) -> GenerationRecord:
    generation_store = store or GenerationStore()
    record = generation_store.get(generation_id)
    return GenerationRecord.model_validate(record)
