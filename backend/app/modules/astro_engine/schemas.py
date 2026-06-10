from datetime import datetime

from pydantic import BaseModel, field_validator

from app.core.errors import AppError


class AstroCalculateRequest(BaseModel):
    birth_date: str
    birth_time: str
    birth_city: str

    @field_validator("birth_date")
    @classmethod
    def validate_birth_date(cls, value: str) -> str:
        try:
            datetime.strptime(value, "%Y-%m-%d")
        except ValueError as exc:
            raise AppError("INVALID_BIRTH_DATE", "Invalid birth_date", 400) from exc
        return value

    @field_validator("birth_time")
    @classmethod
    def validate_birth_time(cls, value: str) -> str:
        try:
            datetime.strptime(value, "%H:%M")
        except ValueError as exc:
            raise AppError("INVALID_BIRTH_TIME", "Invalid birth_time", 400) from exc
        return value

    @field_validator("birth_city")
    @classmethod
    def validate_birth_city(cls, value: str) -> str:
        if not value.strip():
            raise AppError("MISSING_REQUIRED_FIELD", "birth_city is required", 400)
        return value.strip()


class AstroData(BaseModel):
    planet_positions: str
    houses: str
    aspects: str
    additional_points: str


class AstroCalculateResponse(BaseModel):
    status: str
    birth_data: AstroCalculateRequest
    planet_positions: str
    houses: str
    aspects: str
    additional_points: str
    formatted: AstroData
