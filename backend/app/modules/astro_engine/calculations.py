from datetime import UTC, datetime
from zoneinfo import ZoneInfo

import swisseph as swe

from app.core.errors import AppError
from app.modules.astro_engine.city_lookup import CityRecord
from app.modules.astro_engine.constants import (
    ASPECT_ANGLES,
    ASPECT_ORB_DEGREES,
    EPHEMERIS_FLAGS,
    HOUSE_SYSTEM,
    PLANET_CODES,
)
from app.modules.astro_engine.formatting import (
    format_additional_point,
    format_aspect,
    format_house,
    format_planet,
    normalize_longitude,
    split_sign_position,
)
from app.modules.astro_engine.schemas import (
    AdditionalPoint,
    Aspect,
    BirthData,
    HousePosition,
    PlanetPosition,
)


def build_birth_data(payload_birth_date: str, payload_birth_time: str, city: CityRecord) -> BirthData:
    local_dt = datetime.strptime(f"{payload_birth_date} {payload_birth_time}", "%Y-%m-%d %H:%M").replace(
        tzinfo=ZoneInfo(city.timezone)
    )
    utc_dt = local_dt.astimezone(UTC)
    jdet, jdut = swe.utc_to_jd(
        utc_dt.year,
        utc_dt.month,
        utc_dt.day,
        utc_dt.hour,
        utc_dt.minute,
        float(utc_dt.second),
        swe.GREG_CAL,
    )
    _ = jdet
    return BirthData(
        birth_date=payload_birth_date,
        birth_time=payload_birth_time,
        birth_city=city.canonical_name,
        country=city.country,
        latitude=city.latitude,
        longitude=city.longitude,
        timezone=city.timezone,
        utc_datetime=utc_dt.replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        julian_day=round(jdut, 6),
    )


def calculate_houses(julian_day: float, latitude: float, longitude: float) -> tuple[list[HousePosition], tuple[float, ...]]:
    try:
        cusps, ascmc = swe.houses_ex(julian_day, latitude, longitude, HOUSE_SYSTEM)
    except swe.Error as exc:
        raise AppError("ASTRO_CALCULATION_FAILED", "House calculation failed", 500) from exc

    houses: list[HousePosition] = []
    for index, cusp_longitude in enumerate(cusps, start=1):
        sign, degree, minute = split_sign_position(cusp_longitude)
        houses.append(
            HousePosition(
                house=index,
                sign=sign,
                degree=degree,
                minute=minute,
                longitude=round(normalize_longitude(cusp_longitude), 6),
                formatted=format_house(index, sign, degree, minute),
            )
        )
    return houses, ascmc


def calculate_planets(julian_day: float, latitude: float, ascmc: tuple[float, ...]) -> list[PlanetPosition]:
    try:
        ecl_nut, _ = swe.calc_ut(julian_day, swe.ECL_NUT, EPHEMERIS_FLAGS)
    except swe.Error as exc:
        raise AppError("ASTRO_CALCULATION_FAILED", "Obliquity calculation failed", 500) from exc

    eps = ecl_nut[0]
    planets: list[PlanetPosition] = []
    for planet_name, planet_code in PLANET_CODES:
        try:
            xx, _ = swe.calc_ut(julian_day, planet_code, EPHEMERIS_FLAGS)
            house_position = int(swe.house_pos(ascmc[2], latitude, eps, (xx[0], xx[1]), HOUSE_SYSTEM))
        except swe.Error as exc:
            raise AppError("ASTRO_CALCULATION_FAILED", f"Planet calculation failed for {planet_name}", 500) from exc

        sign, degree, minute = split_sign_position(xx[0])
        is_retrograde = xx[3] < 0
        planets.append(
            PlanetPosition(
                planet=planet_name,
                sign=sign,
                degree=degree,
                minute=minute,
                longitude=round(normalize_longitude(xx[0]), 6),
                house=house_position,
                is_retrograde=is_retrograde,
                formatted=format_planet(planet_name, sign, degree, minute, house_position, is_retrograde),
            )
        )
    return planets


def calculate_aspects(planets: list[PlanetPosition]) -> list[Aspect]:
    aspects: list[Aspect] = []
    for index, planet_a in enumerate(planets):
        for planet_b in planets[index + 1 :]:
            delta = abs(planet_a.longitude - planet_b.longitude)
            angle = min(delta, 360 - delta)
            for aspect_name, exact_angle in ASPECT_ANGLES.items():
                orb = abs(angle - exact_angle)
                if orb <= ASPECT_ORB_DEGREES:
                    orb_degree = int(orb)
                    orb_minute = int(round((orb - orb_degree) * 60))
                    if orb_minute == 60:
                        orb_degree += 1
                        orb_minute = 0
                    aspects.append(
                        Aspect(
                            planet_1=planet_a.planet,
                            planet_2=planet_b.planet,
                            aspect=aspect_name,
                            exact_angle=exact_angle,
                            orb_degree=orb_degree,
                            orb_minute=orb_minute,
                            formatted=format_aspect(
                                planet_a.planet,
                                aspect_name,
                                planet_b.planet,
                                orb_degree,
                                orb_minute,
                            ),
                        )
                    )
                    break
    return aspects


def _point_from_longitude(name: str, longitude: float, is_retrograde: bool = False) -> AdditionalPoint:
    sign, degree, minute = split_sign_position(longitude)
    return AdditionalPoint(
        name=name,
        sign=sign,
        degree=degree,
        minute=minute,
        longitude=round(normalize_longitude(longitude), 6),
        is_retrograde=is_retrograde,
        formatted=format_additional_point(name, sign, degree, minute),
    )


def calculate_additional_points(
    julian_day: float,
    ascmc: tuple[float, ...],
    planets: list[PlanetPosition],
) -> list[AdditionalPoint]:
    points = [
        _point_from_longitude("Ascendant", ascmc[0]),
        _point_from_longitude("Midheaven", ascmc[1]),
    ]

    try:
        node_xx, _ = swe.calc_ut(julian_day, swe.TRUE_NODE, EPHEMERIS_FLAGS)
        lilith_xx, _ = swe.calc_ut(julian_day, swe.MEAN_APOG, EPHEMERIS_FLAGS)
    except swe.Error as exc:
        raise AppError("ASTRO_CALCULATION_FAILED", "Node or Lilith calculation failed", 500) from exc

    points.append(_point_from_longitude("North Node", node_xx[0], node_xx[3] < 0))
    points.append(_point_from_longitude("South Node", node_xx[0] + 180, node_xx[3] < 0))
    points.append(_point_from_longitude("Lilith", lilith_xx[0], lilith_xx[3] < 0))

    ascendant = ascmc[0]
    sun = next(planet for planet in planets if planet.planet == "Sun")
    moon = next(planet for planet in planets if planet.planet == "Moon")
    is_day_chart = sun.house >= 7
    part_of_fortune_longitude = (
        ascendant + moon.longitude - sun.longitude
        if is_day_chart
        else ascendant + sun.longitude - moon.longitude
    )
    points.append(_point_from_longitude("Part of Fortune", part_of_fortune_longitude))

    try:
        chiron_xx, _ = swe.calc_ut(julian_day, swe.CHIRON, EPHEMERIS_FLAGS)
    except swe.Error:
        chiron_xx = None

    if chiron_xx is not None:
        points.append(_point_from_longitude("Chiron", chiron_xx[0], chiron_xx[3] < 0))

    return points
