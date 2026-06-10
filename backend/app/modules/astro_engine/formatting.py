from math import floor

from app.modules.astro_engine.constants import SIGNS


def normalize_longitude(longitude: float) -> float:
    return longitude % 360.0


def split_sign_position(longitude: float) -> tuple[str, int, int]:
    normalized = normalize_longitude(longitude)
    sign_index = int(normalized // 30)
    within_sign = normalized % 30
    degree = int(floor(within_sign))
    minute = int(round((within_sign - degree) * 60))
    if minute == 60:
        degree += 1
        minute = 0
    if degree == 30:
        degree = 0
        sign_index = (sign_index + 1) % 12
    return SIGNS[sign_index], degree, minute


def ordinal_house(house_number: int) -> str:
    if 10 <= house_number % 100 <= 20:
        suffix = "th"
    else:
        suffix = {1: "st", 2: "nd", 3: "rd"}.get(house_number % 10, "th")
    return f"{house_number}{suffix}"


def format_degree_minute(degree: int, minute: int) -> str:
    return f"{degree}°{minute:02d}’"


def format_planet(planet: str, sign: str, degree: int, minute: int, house: int, is_retrograde: bool) -> str:
    retrograde_text = ", Retrograde" if is_retrograde else ""
    return (
        f"{planet} in {sign} {format_degree_minute(degree, minute)}"
        f"{retrograde_text}, in {ordinal_house(house)} House"
    )


def format_house(house: int, sign: str, degree: int, minute: int) -> str:
    return f"{ordinal_house(house)} House in {sign} {format_degree_minute(degree, minute)}"


def format_aspect(planet_1: str, aspect: str, planet_2: str, orb_degree: int, orb_minute: int) -> str:
    return f"{planet_1} {aspect} {planet_2}, orb {orb_degree}°{orb_minute:02d}’"


def format_additional_point(name: str, sign: str, degree: int, minute: int) -> str:
    return f"{name} in {sign} {format_degree_minute(degree, minute)}"
