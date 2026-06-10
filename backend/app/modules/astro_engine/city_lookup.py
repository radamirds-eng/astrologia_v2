from dataclasses import dataclass

from app.core.errors import AppError


@dataclass(frozen=True, slots=True)
class CityRecord:
    canonical_name: str
    country: str
    latitude: float
    longitude: float
    timezone: str
    aliases: tuple[str, ...]


CITY_RECORDS = [
    CityRecord("Москва", "Russia", 55.7558, 37.6173, "Europe/Moscow", ("москва", "moscow")),
    CityRecord(
        "Санкт-Петербург",
        "Russia",
        59.9311,
        30.3609,
        "Europe/Moscow",
        ("санкт-петербург", "saint petersburg", "st petersburg", "st. petersburg"),
    ),
    CityRecord("Киев", "Ukraine", 50.4501, 30.5234, "Europe/Kyiv", ("киев", "kyiv", "kiev")),
    CityRecord("Минск", "Belarus", 53.9006, 27.5590, "Europe/Minsk", ("минск", "minsk")),
    CityRecord("Алматы", "Kazakhstan", 43.2389, 76.8897, "Asia/Almaty", ("алматы", "almaty")),
    CityRecord("Ереван", "Armenia", 40.1792, 44.4991, "Asia/Yerevan", ("ереван", "yerevan")),
    CityRecord("Тбилиси", "Georgia", 41.7151, 44.8271, "Asia/Tbilisi", ("тбилиси", "tbilisi")),
    CityRecord("Баку", "Azerbaijan", 40.4093, 49.8671, "Asia/Baku", ("баку", "baku")),
    CityRecord("Стамбул", "Turkey", 41.0082, 28.9784, "Europe/Istanbul", ("стамбул", "istanbul")),
    CityRecord("Рим", "Italy", 41.9028, 12.4964, "Europe/Rome", ("рим", "rome")),
    CityRecord("Милан", "Italy", 45.4642, 9.1900, "Europe/Rome", ("милан", "milan")),
    CityRecord("Турин", "Italy", 45.0703, 7.6869, "Europe/Rome", ("турин", "turin")),
    CityRecord("Париж", "France", 48.8566, 2.3522, "Europe/Paris", ("париж", "paris")),
    CityRecord("Лондон", "United Kingdom", 51.5074, -0.1278, "Europe/London", ("лондон", "london")),
    CityRecord(
        "Нью-Йорк",
        "United States",
        40.7128,
        -74.0060,
        "America/New_York",
        ("нью-йорк", "new york", "new york city", "nyc"),
    ),
    CityRecord(
        "Лос-Анджелес",
        "United States",
        34.0522,
        -118.2437,
        "America/Los_Angeles",
        ("лос-анджелес", "los angeles", "la"),
    ),
    CityRecord("Дубай", "United Arab Emirates", 25.2048, 55.2708, "Asia/Dubai", ("дубай", "dubai")),
]

CITY_INDEX = {
    alias: record
    for record in CITY_RECORDS
    for alias in {record.canonical_name.casefold(), *(item.casefold() for item in record.aliases)}
}


def resolve_city(city_name: str) -> CityRecord:
    key = city_name.strip().casefold()
    record = CITY_INDEX.get(key)
    if record is None:
        raise AppError("CITY_NOT_FOUND", "Birth city not found", 404)
    return record
