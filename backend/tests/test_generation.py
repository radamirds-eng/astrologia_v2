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


def test_astro_calculate_returns_required_keys() -> None:
    response = client.post(
        "/api/astro/calculate",
        json={
            "birth_date": "1998-07-23",
            "birth_time": "00:00",
            "birth_city": "Москва",
        },
    )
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


def test_generate_valid_low_ticket_payload_returns_completed(tmp_path) -> None:
    original_storage = settings.generations_storage
    settings.generations_storage = str(tmp_path / "generations.json")
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "completed"
    assert data["product_type"] == "low_ticket_personal_growth"
    assert data["pdf_template_key"] == "low_ticket_default"
    assert "[MOCK_AI]" in data["generated_text"]


def test_unknown_product_type_returns_invalid_product_type() -> None:
    payload = _valid_payload("unknown")
    response = client.post("/api/generate", json=payload)
    assert response.status_code == 400
    assert response.json()["error_code"] == "INVALID_PRODUCT_TYPE"


def test_invalid_birth_date_returns_invalid_birth_date() -> None:
    payload = _valid_payload()
    payload["birth_date"] = "23-07-1998"
    response = client.post("/api/generate", json=payload)
    assert response.status_code == 400
    assert response.json()["error_code"] == "INVALID_BIRTH_DATE"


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
            "planet_positions": "Sun in Cancer",
            "houses": "1st House in Aries",
            "aspects": "Sun conjunction Moon",
            "additional_points": "Ascendant in Aries",
            "personal_request": "",
            "questionnaire_answers": "",
        },
    )
    assert "{{" not in prompt
    assert "Анна" in prompt


def test_generation_record_is_saved(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    original_storage = settings.generations_storage
    settings.generations_storage = str(storage_path)
    try:
        response = client.post("/api/generate", json=_valid_payload())
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 200
    records = json.loads(storage_path.read_text(encoding="utf-8"))
    assert len(records) == 1
    assert records[0]["final_prompt"]


def test_get_generation_returns_saved_generation(tmp_path) -> None:
    storage_path = tmp_path / "generations.json"
    original_storage = settings.generations_storage
    settings.generations_storage = str(storage_path)
    try:
        create_response = client.post("/api/generate", json=_valid_payload())
        generation_id = create_response.json()["generation_id"]
        response = client.get(f"/api/generations/{generation_id}")
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 200
    assert response.json()["id"] == generation_id


def test_unknown_generation_id_returns_generation_not_found(tmp_path) -> None:
    original_storage = settings.generations_storage
    settings.generations_storage = str(tmp_path / "generations.json")
    try:
        response = client.get("/api/generations/missing-id")
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 404
    assert response.json()["error_code"] == "GENERATION_NOT_FOUND"
