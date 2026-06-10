from app.modules.astro_engine.formatting import (
    format_additional_point,
    format_aspect,
    format_house,
    format_planet,
)
from app.modules.astro_engine.schemas import (
    AdditionalPoint,
    AstroCalculateRequest,
    AstroCalculateResponse,
    AstroFormattedBlocks,
    Aspect,
    BirthData,
    HousePosition,
    PlanetPosition,
)


def calculate_dev_astro_data(payload: AstroCalculateRequest) -> AstroCalculateResponse:
    birth_data = BirthData(
        birth_date=payload.birth_date,
        birth_time=payload.birth_time,
        birth_city=payload.birth_city,
        country="Development",
        latitude=55.7558,
        longitude=37.6173,
        timezone="Europe/Moscow",
        utc_datetime="1998-07-22T20:00:00Z",
        julian_day=2451017.333333,
    )

    planets = [
        PlanetPosition(
            planet="Sun",
            sign="Cancer",
            degree=29,
            minute=48,
            longitude=119.8,
            house=5,
            is_retrograde=False,
            formatted=format_planet("Sun", "Cancer", 29, 48, 5, False),
        ),
        PlanetPosition(
            planet="Moon",
            sign="Cancer",
            degree=20,
            minute=38,
            longitude=110.64,
            house=4,
            is_retrograde=False,
            formatted=format_planet("Moon", "Cancer", 20, 38, 4, False),
        ),
    ]
    houses = [
        HousePosition(
            house=1,
            sign="Aries",
            degree=12,
            minute=0,
            longitude=12.0,
            formatted=format_house(1, "Aries", 12, 0),
        ),
        HousePosition(
            house=2,
            sign="Taurus",
            degree=8,
            minute=0,
            longitude=38.0,
            formatted=format_house(2, "Taurus", 8, 0),
        ),
    ]
    aspects = [
        Aspect(
            planet_1="Sun",
            planet_2="Moon",
            aspect="conjunction",
            exact_angle=0,
            orb_degree=2,
            orb_minute=10,
            formatted=format_aspect("Sun", "conjunction", "Moon", 2, 10),
        )
    ]
    additional_points = [
        AdditionalPoint(
            name="Ascendant",
            sign="Aries",
            degree=12,
            minute=0,
            longitude=12.0,
            is_retrograde=False,
            formatted=format_additional_point("Ascendant", "Aries", 12, 0),
        ),
        AdditionalPoint(
            name="Midheaven",
            sign="Capricorn",
            degree=4,
            minute=20,
            longitude=274.333333,
            is_retrograde=False,
            formatted=format_additional_point("Midheaven", "Capricorn", 4, 20),
        ),
    ]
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
