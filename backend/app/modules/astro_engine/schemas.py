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


class BirthData(BaseModel):
    birth_date: str
    birth_time: str
    birth_city: str
    country: str
    latitude: float
    longitude: float
    timezone: str
    utc_datetime: str
    julian_day: float


class PlanetPosition(BaseModel):
    planet: str
    sign: str
    degree: int
    minute: int
    longitude: float
    house: int
    is_retrograde: bool
    formatted: str


class HousePosition(BaseModel):
    house: int
    sign: str
    degree: int
    minute: int
    longitude: float
    formatted: str


class Aspect(BaseModel):
    planet_1: str
    planet_2: str
    aspect: str
    exact_angle: int
    orb_degree: int
    orb_minute: int
    formatted: str


class AdditionalPoint(BaseModel):
    name: str
    sign: str
    degree: int
    minute: int
    longitude: float
    is_retrograde: bool = False
    formatted: str


class AstroFormattedBlocks(BaseModel):
    planet_positions: str
    houses: str
    aspects: str
    additional_points: str


class AstroCalculateResponse(BaseModel):
    status: str
    birth_data: BirthData
    planet_positions: list[PlanetPosition]
    houses: list[HousePosition]
    aspects: list[Aspect]
    additional_points: list[AdditionalPoint]
    formatted: AstroFormattedBlocks
