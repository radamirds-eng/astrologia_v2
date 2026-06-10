import json

from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app
from app.modules.prompts.service import build_prompt

client = TestClient(app)


def _valid_payload(product_type: str = "low_ticket_personal_growth") -> dict:
    return {
        "name": "Анна",
        "birth_date": "1998-07-23",
        "birth_time": "00:00",
        "birth_city": "Москва",
        "gender": "female",
        "product_type": product_type,
        "language": "ru",
        "personal_request": None,
        "questionnaire_answers": [],
    }


def _set_storage(tmp_path) -> str:
    return str(tmp_path / "generations.json")


def test_astro_calculate_dev_mode_returns_structured_contract_shape() -> None:
    original_mode = settings.astro_engine_mode
    settings.astro_engine_mode = "dev"
    try:
        response = client.post(
            "/api/astro/calculate",
            json={
                "birth_date": "1998-07-23",
                "birth_time": "00:00",
                "birth_city": "Москва",
            },
        )
    finally:
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    data = response.json()
    assert set(data.keys()) == {
        "status",
        "birth_data",
        "planet_positions",
        "houses",
        "aspects",
        "additional_points",
        "formatted",
    }
    assert isinstance(data["planet_positions"], list)
    assert isinstance(data["formatted"]["planet_positions"], str)


def test_astro_calculate_real_mode_for_moscow_returns_required_structures() -> None:
    original_mode = settings.astro_engine_mode
    settings.astro_engine_mode = "real"
    try:
        response = client.post(
            "/api/astro/calculate",
            json={
                "birth_date": "1998-07-23",
                "birth_time": "00:00",
                "birth_city": "Москва",
            },
        )
    finally:
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "completed"
    assert data["birth_data"]["latitude"]
    assert data["birth_data"]["longitude"]
    assert data["birth_data"]["timezone"] == "Europe/Moscow"
    assert data["birth_data"]["utc_datetime"]
    assert data["birth_data"]["julian_day"]
    assert len(data["planet_positions"]) == 10
    assert len(data["houses"]) == 12
    assert data["formatted"]["planet_positions"]
    assert data["formatted"]["houses"]
    assert data["formatted"]["additional_points"]


def test_unknown_city_returns_city_not_found() -> None:
    original_mode = settings.astro_engine_mode
    settings.astro_engine_mode = "real"
    try:
        response = client.post(
            "/api/astro/calculate",
            json={
                "birth_date": "1998-07-23",
                "birth_time": "00:00",
                "birth_city": "Unknown City",
            },
        )
    finally:
        settings.astro_engine_mode = original_mode

    assert response.status_code == 404
    assert response.json()["error_code"] == "CITY_NOT_FOUND"


def test_invalid_birth_date_returns_invalid_birth_date() -> None:
    payload = _valid_payload()
    payload["birth_date"] = "23-07-1998"
    response = client.post("/api/generate", json=payload)
    assert response.status_code == 400
    assert response.json()["error_code"] == "INVALID_BIRTH_DATE"


def test_invalid_birth_time_returns_invalid_birth_time() -> None:
    response = client.post(
        "/api/astro/calculate",
        json={
            "birth_date": "1998-07-23",
            "birth_time": "25:61",
            "birth_city": "Москва",
        },
    )
    assert response.status_code == 400
    assert response.json()["error_code"] == "INVALID_BIRTH_TIME"


def test_every_planet_has_expected_schema_in_real_mode() -> None:
    original_mode = settings.astro_engine_mode
    settings.astro_engine_mode = "real"
    try:
        response = client.post(
            "/api/astro/calculate",
            json={
                "birth_date": "1998-07-23",
                "birth_time": "00:00",
                "birth_city": "Москва",
            },
        )
    finally:
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    for planet in response.json()["planet_positions"]:
        assert {
            "planet",
            "sign",
            "degree",
            "minute",
            "longitude",
            "house",
            "is_retrograde",
            "formatted",
        }.issubset(planet.keys())


def test_every_house_has_expected_schema_in_real_mode() -> None:
    original_mode = settings.astro_engine_mode
    settings.astro_engine_mode = "real"
    try:
        response = client.post(
            "/api/astro/calculate",
            json={
                "birth_date": "1998-07-23",
                "birth_time": "00:00",
                "birth_city": "Москва",
            },
        )
    finally:
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    for house in response.json()["houses"]:
        assert {"house", "sign", "degree", "minute", "longitude", "formatted"}.issubset(house.keys())


def test_aspects_have_expected_schema() -> None:
    original_mode = settings.astro_engine_mode
    settings.astro_engine_mode = "real"
    try:
        response = client.post(
            "/api/astro/calculate",
            json={
                "birth_date": "1998-07-23",
                "birth_time": "00:00",
                "birth_city": "Москва",
            },
        )
    finally:
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    aspects = response.json()["aspects"]
    assert aspects
    assert {
        "planet_1",
        "planet_2",
        "aspect",
        "exact_angle",
        "orb_degree",
        "orb_minute",
        "formatted",
    }.issubset(aspects[0].keys())


def test_additional_points_include_ascendant_and_midheaven() -> None:
    original_mode = settings.astro_engine_mode
    settings.astro_engine_mode = "real"
    try:
        response = client.post(
            "/api/astro/calculate",
            json={
                "birth_date": "1998-07-23",
                "birth_time": "00:00",
                "birth_city": "Москва",
            },
        )
    finally:
        settings.astro_engine_mode = original_mode

    names = {item["name"] for item in response.json()["additional_points"]}
    assert "Ascendant" in names
    assert "Midheaven" in names


def test_generate_valid_low_ticket_payload_returns_completed_after_astro_migration(tmp_path) -> None:
    original_storage = settings.generations_storage
    original_mode = settings.astro_engine_mode
    settings.generations_storage = _set_storage(tmp_path)
    settings.astro_engine_mode = "real"
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "completed"
    assert data["product_type"] == "low_ticket_personal_growth"
    assert data["pdf_template_key"] == "low_ticket_default"
    assert "[MOCK_AI]" in data["generated_text"]
    assert len(data["astro_data"]["planet_positions"]) == 10


def test_final_prompt_contains_formatted_astro_blocks_and_no_unreplaced_variables(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    original_storage = settings.generations_storage
    original_mode = settings.astro_engine_mode
    settings.generations_storage = str(storage_path)
    settings.astro_engine_mode = "real"
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    records = json.loads(storage_path.read_text(encoding="utf-8"))
    final_prompt = records[0]["final_prompt"]
    assert "{{" not in final_prompt
    assert "Sun in" in final_prompt
    assert "House in" in final_prompt


def test_questionnaire_answers_accepts_question_and_answer_objects(tmp_path) -> None:
    payload = _valid_payload("main_product")
    payload["personal_request"] = "Need a detailed reading"
    payload["questionnaire_answers"] = [
        {"question": "What should I focus on?", "answer": "Career"},
        {"question": "Primary challenge?", "answer": "Confidence"},
    ]
    original_storage = settings.generations_storage
    original_mode = settings.astro_engine_mode
    settings.generations_storage = _set_storage(tmp_path)
    settings.astro_engine_mode = "real"
    try:
        response = client.post("/api/generate", json=payload)
    finally:
        settings.generations_storage = original_storage
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    assert response.json()["status"] == "completed"


def test_unknown_product_type_returns_invalid_product_type() -> None:
    payload = _valid_payload("unknown")
    response = client.post("/api/generate", json=payload)
    assert response.status_code == 400
    assert response.json()["error_code"] == "INVALID_PRODUCT_TYPE"


def test_missing_required_field_returns_normalized_error() -> None:
    payload = _valid_payload()
    del payload["name"]
    response = client.post("/api/generate", json=payload)
    assert response.status_code == 400
    assert response.json()["error_code"] == "MISSING_REQUIRED_FIELD"


def test_main_product_without_personal_request_returns_error() -> None:
    payload = _valid_payload("main_product")
    response = client.post("/api/generate", json=payload)
    assert response.status_code == 400
    assert response.json()["error_code"] == "MAIN_PRODUCT_REQUEST_REQUIRED"


def test_main_product_without_questionnaire_answers_returns_error() -> None:
    payload = _valid_payload("main_product")
    payload["personal_request"] = "Need a detailed reading"
    response = client.post("/api/generate", json=payload)
    assert response.status_code == 400
    assert response.json()["error_code"] == "MAIN_PRODUCT_QUESTIONNAIRE_REQUIRED"


def test_prompt_engine_replaces_all_variables() -> None:
    prompt, _ = build_prompt(
        "free",
        {
            "name": "Анна",
            "gender": "female",
            "birth_date": "1998-07-23",
            "birth_time": "00:00",
            "birth_city": "Москва",
            "product_type": "free",
            "language": "ru",
            "planet_positions": "Sun in Cancer 29°48’, in 5th House",
            "houses": "1st House in Aries 12°00’",
            "aspects": "Sun conjunction Moon, orb 2°10’",
            "additional_points": "Ascendant in Aries 12°00’",
            "personal_request": "",
            "questionnaire_answers": "Question: Focus?\nAnswer: Career",
        },
    )
    assert "{{" not in prompt
    assert "Анна" in prompt


def test_generation_record_is_saved(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    original_storage = settings.generations_storage
    original_mode = settings.astro_engine_mode
    settings.generations_storage = str(storage_path)
    settings.astro_engine_mode = "real"
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    records = json.loads(storage_path.read_text(encoding="utf-8"))
    assert len(records) == 1
    assert records[0]["final_prompt"]
    assert records[0]["astro_data_structured"]["planet_positions"]
    assert records[0]["astro_data_formatted"]["planet_positions"]


def test_get_generation_returns_saved_generation(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    original_storage = settings.generations_storage
    original_mode = settings.astro_engine_mode
    settings.generations_storage = str(storage_path)
    settings.astro_engine_mode = "real"
    try:
        create_response = client.post("/api/generate", json=_valid_payload())
        generation_id = create_response.json()["generation_id"]
        response = client.get(f"/api/generations/{generation_id}")
    finally:
        settings.generations_storage = original_storage
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    assert response.json()["id"] == generation_id


def test_unknown_generation_id_returns_generation_not_found(tmp_path) -> None:
    original_storage = settings.generations_storage
    settings.generations_storage = _set_storage(tmp_path)
    try:
        response = client.get("/api/generations/missing-id")
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 404
    assert response.json()["error_code"] == "GENERATION_NOT_FOUND"
