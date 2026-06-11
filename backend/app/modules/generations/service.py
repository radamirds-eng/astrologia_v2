from uuid import uuid4

from app.core.errors import AppError
from app.modules.ai import generate_text
from app.modules.astro_engine import AstroCalculateRequest, calculate_astro_data
from app.modules.generations.schemas import (
    GenerateRequest,
    GenerateResponse,
    GenerationAstroData,
    GenerationError,
    GenerationListItem,
    GenerationListResponse,
    GenerationRecord,
    GenerationStatus,
    QuestionnaireAnswer,
    UserData,
)
from app.modules.prompts import build_prompt
from app.modules.storage import GenerationStore


def _format_questionnaire_answers(items: list[QuestionnaireAnswer]) -> str:
    if not items:
        return ""
    return "\n".join(f"Question: {item.question}\nAnswer: {item.answer}" for item in items)


def _build_prompt_variables(payload: GenerateRequest, astro_data: GenerationAstroData) -> dict[str, str]:
    return {
        "name": payload.name,
        "gender": payload.gender,
        "birth_date": payload.birth_date,
        "birth_time": payload.birth_time,
        "birth_city": payload.birth_city,
        "product_type": payload.product_type,
        "language": payload.language,
        "planet_positions": astro_data.formatted.planet_positions,
        "houses": astro_data.formatted.houses,
        "aspects": astro_data.formatted.aspects,
        "additional_points": astro_data.formatted.additional_points,
        "personal_request": payload.personal_request or "",
        "questionnaire_answers": _format_questionnaire_answers(payload.questionnaire_answers),
    }


def _make_user_data(payload: GenerateRequest) -> UserData:
    return UserData(
        name=payload.name,
        birth_date=payload.birth_date,
        birth_time=payload.birth_time,
        birth_city=payload.birth_city,
        gender=payload.gender,
        language=payload.language,
    )


def _initial_record(payload: GenerateRequest, generation_id: str, now: str) -> GenerationRecord:
    return GenerationRecord(
        id=generation_id,
        status="created",
        product_type=payload.product_type,
        user_data=_make_user_data(payload),
        astro_data=None,
        prompt_file=None,
        example_files=[],
        final_prompt=None,
        generated_text=None,
        pdf_template_key=None,
        error=None,
        created_at=now,
        updated_at=now,
        completed_at=None,
        failed_at=None,
    )


def _update_record(
    store: GenerationStore,
    generation_id: str,
    *,
    status: GenerationStatus | None = None,
    **patch: object,
) -> dict:
    update_patch = {**patch, "updated_at": GenerationRecord.timestamp()}
    if status is not None:
        update_patch["status"] = status
    return store.update(generation_id, update_patch)


def _persist_failure(
    store: GenerationStore,
    generation_id: str,
    *,
    error: AppError,
    stage: str,
) -> None:
    _update_record(
        store,
        generation_id,
        status="failed",
        error=GenerationError(error_code=error.error_code, message=error.message, stage=stage).model_dump(),
        failed_at=GenerationRecord.timestamp(),
    )


def generate_product(
    payload: GenerateRequest,
    store: GenerationStore | None = None,
    *,
    create_order: bool = True,
) -> GenerateResponse:
    generation_store = store or GenerationStore()
    generation_id = str(uuid4())
    now = GenerationRecord.timestamp()
    record = _initial_record(payload, generation_id, now)

    generation_store.save(record.model_dump())

    current_stage = "validation"
    try:
        _update_record(generation_store, generation_id, status="validating")

        current_stage = "calculating_astro"
        _update_record(generation_store, generation_id, status="calculating_astro")
        astro_response = calculate_astro_data(
            AstroCalculateRequest(
                birth_date=payload.birth_date,
                birth_time=payload.birth_time,
                birth_city=payload.birth_city,
            )
        )
        astro_data = GenerationAstroData(
            structured=astro_response,
            formatted=astro_response.formatted,
        )
        _update_record(
            generation_store,
            generation_id,
            status="astro_calculated",
            astro_data=astro_data.model_dump(),
        )

        current_stage = "building_prompt"
        _update_record(generation_store, generation_id, status="building_prompt")
        final_prompt, product = build_prompt(
            payload.product_type,
            _build_prompt_variables(payload, astro_data),
        )
        _update_record(
            generation_store,
            generation_id,
            status="prompt_built",
            final_prompt=final_prompt,
            prompt_file=f"prompts/{product.prompt_file}",
            example_files=[f"examples/{example_file}" for example_file in product.example_files],
            pdf_template_key=product.pdf_template_key,
        )

        current_stage = "generating_text"
        _update_record(generation_store, generation_id, status="generating_text")
        generated_text = generate_text(
            prompt=final_prompt,
            product_type=payload.product_type,
            user_name=payload.name,
        )

        completed_at = GenerationRecord.timestamp()
        completed_record = _update_record(
            generation_store,
            generation_id,
            status="completed",
            astro_data=astro_data.model_dump(),
            generated_text=generated_text,
            error=None,
            completed_at=completed_at,
            failed_at=None,
        )
        parsed = GenerationRecord.model_validate(completed_record)

        if create_order:
            from app.modules.orders.service import create_order_from_generation

            create_order_from_generation(payload, parsed)

        return GenerateResponse(
            generation_id=parsed.id,
            status=parsed.status,
            product_type=parsed.product_type,
            user_data=parsed.user_data,
            astro_data=parsed.astro_data,
            generated_text=parsed.generated_text or "",
            pdf_template_key=parsed.pdf_template_key or "",
        )
    except AppError as exc:
        _persist_failure(generation_store, generation_id, error=exc, stage=current_stage)
        raise exc


def get_generation(generation_id: str, store: GenerationStore | None = None) -> GenerationRecord:
    generation_store = store or GenerationStore()
    record = generation_store.get(generation_id)
    return GenerationRecord.model_validate(record)


def list_generations(limit: int = 50, store: GenerationStore | None = None) -> GenerationListResponse:
    generation_store = store or GenerationStore()
    items = [
        GenerationListItem.model_validate(record)
        for record in generation_store.list_recent(limit=limit)
    ]
    return GenerationListResponse(items=items)
