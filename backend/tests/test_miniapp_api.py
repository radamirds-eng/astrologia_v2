import json
from pathlib import Path

from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app, create_app
from app.modules.generations import GenerateResponse

client = TestClient(app)
REPO_ROOT = Path(__file__).resolve().parents[2]
EXAMPLES_DIR = REPO_ROOT / "docs" / "examples"


def _example_json(name: str) -> dict:
    return json.loads((EXAMPLES_DIR / name).read_text(encoding="utf-8"))


def test_cors_allows_local_miniapp_origin() -> None:
    original_origins = settings.cors_allowed_origins
    settings.cors_allowed_origins = "http://localhost:3000,http://localhost:3001"
    try:
        cors_client = TestClient(create_app())
        response = cors_client.options(
            "/api/miniapp/readiness",
            headers={
                "Origin": "http://localhost:3000",
                "Access-Control-Request-Method": "GET",
            },
        )
    finally:
        settings.cors_allowed_origins = original_origins

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:3000"


def test_miniapp_readiness_returns_ready_contract() -> None:
    response = client.get("/api/miniapp/readiness")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ready",
        "api_version": "0.1.0",
        "features": {
            "generation": True,
            "real_astro_engine": True,
            "mock_ai": True,
            "openai_ai": True,
            "json_storage": True,
            "payments": False,
            "telegram_runtime": False,
        },
    }


def test_miniapp_readiness_does_not_expose_secrets() -> None:
    response = client.get("/api/miniapp/readiness")
    body = response.text

    assert "OPENAI_API_KEY" not in body
    assert "openai_api_key" not in body
    if settings.openai_api_key:
        assert settings.openai_api_key not in body


def test_generate_low_ticket_example_payload_still_works(tmp_path) -> None:
    original_storage = settings.generations_storage
    settings.generations_storage = str(tmp_path / "generations.json")
    try:
        response = client.post("/api/generate", json=_example_json("generate-low-ticket-request.json"))
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "completed"
    assert data["product_type"] == "low_ticket_personal_growth"


def test_generate_main_product_example_payload_still_works(tmp_path) -> None:
    original_storage = settings.generations_storage
    settings.generations_storage = str(tmp_path / "generations.json")
    try:
        response = client.post("/api/generate", json=_example_json("generate-main-product-request.json"))
    finally:
        settings.generations_storage = original_storage

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "completed"
    assert data["product_type"] == "main_product"


def test_invalid_product_type_error_contract_remains_stable() -> None:
    payload = _example_json("generate-low-ticket-request.json")
    payload["product_type"] = "invalid-product"

    response = client.post("/api/generate", json=payload)

    assert response.status_code == 400
    assert response.json() == {
        "status": "error",
        "error_code": "INVALID_PRODUCT_TYPE",
        "message": "Invalid product_type",
    }


def test_generate_response_example_matches_contract() -> None:
    example = _example_json("generate-low-ticket-response.json")
    parsed = GenerateResponse.model_validate(example)

    assert parsed.status == "completed"
    assert parsed.astro_data.structured.formatted.planet_positions


def test_api_error_example_matches_contract() -> None:
    example = _example_json("api-error-response.json")

    assert example == {
        "status": "error",
        "error_code": "INVALID_PRODUCT_TYPE",
        "message": "Invalid product_type",
    }
