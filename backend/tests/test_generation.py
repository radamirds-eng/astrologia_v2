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


def test_generate_returns_nested_astro_data_shape_in_real_mode(tmp_path) -> None:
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
    assert "structured" in data["astro_data"]
    assert "formatted" in data["astro_data"]
    assert len(data["astro_data"]["structured"]["planet_positions"]) == 10
    assert data["astro_data"]["formatted"]["planet_positions"]


def test_completed_generation_record_has_completion_fields(tmp_path) -> None:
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
    record = json.loads(storage_path.read_text(encoding="utf-8"))[0]
    assert record["status"] == "completed"
    assert record["completed_at"] is not None
    assert record["failed_at"] is None
    assert record["generated_text"] is not None
    assert record["error"] is None


def test_generation_record_lifecycle_fields_exist(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    original_storage = settings.generations_storage
    settings.generations_storage = str(storage_path)
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 200
    record = json.loads(storage_path.read_text(encoding="utf-8"))[0]
    assert {"created_at", "updated_at", "completed_at", "failed_at", "status"}.issubset(record.keys())


def test_get_generation_returns_full_new_record_shape(tmp_path) -> None:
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
    data = response.json()
    assert data["id"] == generation_id
    assert "astro_data" in data
    assert "structured" in data["astro_data"]
    assert "formatted" in data["astro_data"]
    assert "final_prompt" in data


def test_get_generations_list_returns_list_response_without_final_prompt(tmp_path) -> None:
    original_storage = settings.generations_storage
    settings.generations_storage = _set_storage(tmp_path)
    try:
        client.post("/api/generate", json=_valid_payload())
        response = client.get("/api/generations?limit=10")
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 200
    data = response.json()
    assert "items" in data
    assert isinstance(data["items"], list)
    assert "final_prompt" not in data["items"][0]


def test_prompt_failure_persists_failed_record(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    prompts_dir = tmp_path / "prompts"
    prompts_dir.mkdir()
    original_storage = settings.generations_storage
    original_prompts = settings.prompts_dir
    settings.generations_storage = str(storage_path)
    settings.prompts_dir = str(prompts_dir)
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage
        settings.prompts_dir = original_prompts

    assert response.status_code == 500
    assert response.json()["error_code"] == "PROMPT_NOT_FOUND"
    record = json.loads(storage_path.read_text(encoding="utf-8"))[0]
    assert record["status"] == "failed"
    assert record["error"]["error_code"] == "PROMPT_NOT_FOUND"
    assert record["error"]["stage"] == "building_prompt"
    assert record["failed_at"] is not None


def test_ai_failure_persists_failed_record(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    original_storage = settings.generations_storage
    original_provider = settings.ai_provider
    original_key = settings.openai_api_key
    settings.generations_storage = str(storage_path)
    settings.ai_provider = "openai"
    settings.openai_api_key = ""
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage
        settings.ai_provider = original_provider
        settings.openai_api_key = original_key

    assert response.status_code == 500
    assert response.json()["error_code"] == "AI_GENERATION_FAILED"
    record = json.loads(storage_path.read_text(encoding="utf-8"))[0]
    assert record["status"] == "failed"
    assert record["error"]["error_code"] == "AI_GENERATION_FAILED"
    assert record["error"]["stage"] == "generating_text"
    assert record["failed_at"] is not None


def test_invalid_json_storage_returns_generation_storage_failed(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    storage_path.write_text("{bad json", encoding="utf-8")
    original_storage = settings.generations_storage
    settings.generations_storage = str(storage_path)
    try:
        response = client.get("/api/generations?limit=10")
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 500
    assert response.json()["error_code"] == "GENERATION_STORAGE_FAILED"


def test_unknown_generation_id_returns_generation_not_found(tmp_path) -> None:
    original_storage = settings.generations_storage
    settings.generations_storage = _set_storage(tmp_path)
    try:
        response = client.get("/api/generations/missing-id")
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 404
    assert response.json()["error_code"] == "GENERATION_NOT_FOUND"


def test_generate_still_works_with_real_astro_mode(tmp_path) -> None:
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
    assert response.json()["status"] == "completed"


def test_generate_still_works_with_dev_astro_mode(tmp_path) -> None:
    original_storage = settings.generations_storage
    original_mode = settings.astro_engine_mode
    settings.generations_storage = _set_storage(tmp_path)
    settings.astro_engine_mode = "dev"
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage
        settings.astro_engine_mode = original_mode

    assert response.status_code == 200
    assert response.json()["status"] == "completed"


def test_questionnaire_answers_object_array_still_works(tmp_path) -> None:
    payload = _valid_payload("main_product")
    payload["personal_request"] = "Need a detailed reading"
    payload["questionnaire_answers"] = [
        {"question": "What should I focus on?", "answer": "Career"},
        {"question": "Primary challenge?", "answer": "Confidence"},
    ]
    original_storage = settings.generations_storage
    settings.generations_storage = _set_storage(tmp_path)
    try:
        response = client.post("/api/generate", json=payload)
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 200
    assert response.json()["status"] == "completed"


def test_final_prompt_has_no_unreplaced_variables(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    original_storage = settings.generations_storage
    settings.generations_storage = str(storage_path)
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 200
    final_prompt = json.loads(storage_path.read_text(encoding="utf-8"))[0]["final_prompt"]
    assert final_prompt is not None
    assert "{{" not in final_prompt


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
