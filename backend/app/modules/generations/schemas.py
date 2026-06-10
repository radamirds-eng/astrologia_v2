from datetime import UTC, datetime
from typing import Literal

from pydantic import BaseModel, Field, model_validator

from app.core.errors import AppError
from app.modules.astro_engine.schemas import AstroCalculateRequest, AstroCalculateResponse, AstroFormattedBlocks
from app.modules.products import PRODUCT_REGISTRY

ProductType = Literal[
    "free",
    "low_ticket_personal_growth",
    "low_ticket_money",
    "low_ticket_relationships",
    "main_product",
]
Gender = Literal["male", "female", "not_specified"]
Language = Literal["ru", "en"]
GenerationStatus = Literal[
    "created",
    "validating",
    "calculating_astro",
    "astro_calculated",
    "building_prompt",
    "prompt_built",
    "generating_text",
    "completed",
    "failed",
]


class QuestionnaireAnswer(BaseModel):
    question: str
    answer: str

    @model_validator(mode="after")
    def validate_item(self) -> "QuestionnaireAnswer":
        if not self.question.strip() or not self.answer.strip():
            raise AppError(
                "MISSING_REQUIRED_FIELD",
                "questionnaire_answers items must include question and answer",
                400,
            )
        return self


class UserData(BaseModel):
    name: str
    birth_date: str
    birth_time: str
    birth_city: str
    gender: Gender
    language: Language


class GenerateRequest(BaseModel):
    name: str
    birth_date: str
    birth_time: str
    birth_city: str
    gender: str
    product_type: str
    language: str
    personal_request: str | None = None
    questionnaire_answers: list[QuestionnaireAnswer] = Field(default_factory=list)

    @model_validator(mode="after")
    def validate_request(self) -> "GenerateRequest":
        if not self.name.strip():
            raise AppError("MISSING_REQUIRED_FIELD", "name is required", 400)

        AstroCalculateRequest(
            birth_date=self.birth_date,
            birth_time=self.birth_time,
            birth_city=self.birth_city,
        )

        if self.gender not in {"male", "female", "not_specified"}:
            raise AppError("INVALID_GENDER", "Invalid gender", 400)

        if self.product_type not in PRODUCT_REGISTRY:
            raise AppError("INVALID_PRODUCT_TYPE", "Invalid product_type", 400)

        if self.language not in {"ru", "en"}:
            raise AppError("INVALID_LANGUAGE", "Invalid language", 400)

        if self.product_type == "main_product":
            if not (self.personal_request or "").strip():
                raise AppError(
                    "MAIN_PRODUCT_REQUEST_REQUIRED",
                    "personal_request is required for main_product",
                    400,
                )
            if not self.questionnaire_answers:
                raise AppError(
                    "MAIN_PRODUCT_QUESTIONNAIRE_REQUIRED",
                    "questionnaire_answers are required for main_product",
                    400,
                )

        return self


class GenerationError(BaseModel):
    error_code: str
    message: str
    stage: str


class GenerationAstroData(BaseModel):
    structured: AstroCalculateResponse
    formatted: AstroFormattedBlocks


class GenerateResponse(BaseModel):
    generation_id: str
    status: GenerationStatus
    product_type: ProductType
    user_data: UserData
    astro_data: GenerationAstroData
    generated_text: str
    pdf_template_key: str


class GenerationRecord(BaseModel):
    id: str
    status: GenerationStatus
    product_type: ProductType
    user_data: UserData
    astro_data: GenerationAstroData | None
    prompt_file: str | None
    example_files: list[str]
    final_prompt: str | None
    generated_text: str | None
    pdf_template_key: str | None
    error: GenerationError | None = None
    created_at: str
    updated_at: str
    completed_at: str | None
    failed_at: str | None

    @classmethod
    def timestamp(cls) -> str:
        return datetime.now(UTC).isoformat().replace("+00:00", "Z")


class GenerationListItem(BaseModel):
    id: str
    status: GenerationStatus
    product_type: ProductType
    created_at: str
    updated_at: str
    completed_at: str | None
    failed_at: str | None


class GenerationListResponse(BaseModel):
    items: list[GenerationListItem]
