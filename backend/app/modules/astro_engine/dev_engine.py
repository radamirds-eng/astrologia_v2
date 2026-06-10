from app.modules.astro_engine.schemas import AstroCalculateRequest, AstroCalculateResponse, AstroData


def calculate_dev_astro_data(payload: AstroCalculateRequest) -> AstroCalculateResponse:
    city = payload.birth_city.strip()
    planet_positions = f"Sun aligned with {city} signature for {payload.birth_date} at {payload.birth_time}"
    houses = f"1st House calibrated for {city}"
    aspects = f"Sun trine Moon for {payload.birth_date}"
    additional_points = f"Ascendant reference for {city} at {payload.birth_time}"
    formatted = AstroData(
        planet_positions=planet_positions,
        houses=houses,
        aspects=aspects,
        additional_points=additional_points,
    )
    return AstroCalculateResponse(
        status="completed",
        birth_data=payload,
        planet_positions=planet_positions,
        houses=houses,
        aspects=aspects,
        additional_points=additional_points,
        formatted=formatted,
    )
