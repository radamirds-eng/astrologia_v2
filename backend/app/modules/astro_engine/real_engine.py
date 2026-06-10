from app.modules.astro_engine.calculations import (
    build_birth_data,
    calculate_additional_points,
    calculate_aspects,
    calculate_houses,
    calculate_planets,
)
from app.modules.astro_engine.city_lookup import resolve_city
from app.modules.astro_engine.schemas import AstroCalculateRequest, AstroCalculateResponse, AstroFormattedBlocks


def calculate_real_astro_data(payload: AstroCalculateRequest) -> AstroCalculateResponse:
    city = resolve_city(payload.birth_city)
    birth_data = build_birth_data(payload.birth_date, payload.birth_time, city)
    houses, ascmc = calculate_houses(birth_data.julian_day, city.latitude, city.longitude)
    planets = calculate_planets(birth_data.julian_day, city.latitude, ascmc)
    aspects = calculate_aspects(planets)
    additional_points = calculate_additional_points(birth_data.julian_day, ascmc, planets)

    return AstroCalculateResponse(
        status="completed",
        birth_data=birth_data,
        planet_positions=planets,
        houses=houses,
        aspects=aspects,
        additional_points=additional_points,
        formatted=AstroFormattedBlocks(
            planet_positions="\n".join(item.formatted for item in planets),
            houses="\n".join(item.formatted for item in houses),
            aspects="\n".join(item.formatted for item in aspects),
            additional_points="\n".join(item.formatted for item in additional_points),
        ),
    )
