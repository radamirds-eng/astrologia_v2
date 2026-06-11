import json
from datetime import UTC, datetime, timedelta
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.core.errors import AppError
from app.main import app
from app.modules.orders.store import OrdersStore

client = TestClient(app)

FREE_GENERATE_PAYLOAD = {
    "name": "Анна",
    "birth_date": "1998-07-23",
    "birth_time": "00:00",
    "birth_city": "Москва",
    "gender": "female",
    "product_type": "free",
    "language": "ru",
    "personal_request": None,
    "questionnaire_answers": [],
}


@pytest.fixture
def orders_storage(tmp_path):
    original_orders = settings.orders_storage
    original_generations = settings.generations_storage
    settings.orders_storage = str(tmp_path / "orders.json")
    settings.generations_storage = str(tmp_path / "generations.json")
    yield settings.orders_storage
    settings.orders_storage = original_orders
    settings.generations_storage = original_generations


def _generate_free_order(orders_storage) -> dict:
    response = client.post("/api/generate", json=FREE_GENERATE_PAYLOAD)
    assert response.status_code == 200
    generation_id = response.json()["generation_id"]
    orders_response = client.get("/api/creator/orders?period=90d&limit=5")
    assert orders_response.status_code == 200
    items = orders_response.json()["items"]
    assert len(items) >= 1
    order = next(item for item in items if item["report"]["generationId"] == generation_id)
    return order


def test_order_store_handles_missing_file(tmp_path) -> None:
    path = tmp_path / "missing" / "orders.json"
    store = OrdersStore(path=path)
    assert store.list_all() == []


def test_order_store_handles_empty_file(tmp_path) -> None:
    path = tmp_path / "orders.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("", encoding="utf-8")
    store = OrdersStore(path=path)
    assert store.list_all() == []


def test_order_store_returns_controlled_error_on_invalid_json(tmp_path) -> None:
    path = tmp_path / "orders.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("{invalid", encoding="utf-8")
    store = OrdersStore(path=path)
    with pytest.raises(AppError) as exc_info:
        store.list_all()
    assert exc_info.value.error_code == "ORDERS_STORAGE_FAILED"


def test_generate_creates_order_for_free_product(orders_storage) -> None:
    order = _generate_free_order(orders_storage)
    assert order["productType"] == "free"


def test_created_order_has_payment_status_free(orders_storage) -> None:
    order = _generate_free_order(orders_storage)
    assert order["paymentStatus"] == "free"


def test_created_order_has_generation_status_completed(orders_storage) -> None:
    order = _generate_free_order(orders_storage)
    assert order["generationStatus"] == "completed"


def test_get_creator_orders_returns_created_order(orders_storage) -> None:
    order = _generate_free_order(orders_storage)
    response = client.get("/api/creator/orders?period=90d&limit=5")
    assert response.status_code == 200
    ids = [item["id"] for item in response.json()["items"]]
    assert order["id"] in ids


def test_get_creator_order_detail_returns_detail(orders_storage) -> None:
    order = _generate_free_order(orders_storage)
    response = client.get(f"/api/creator/orders/{order['id']}")
    assert response.status_code == 200
    assert response.json()["order"]["id"] == order["id"]


def test_list_filter_by_product_type(orders_storage) -> None:
    _generate_free_order(orders_storage)
    response = client.get("/api/creator/orders?period=90d&productType=free&limit=5")
    assert response.status_code == 200
    assert all(item["productType"] == "free" for item in response.json()["items"])


def test_list_filter_by_period(orders_storage, tmp_path) -> None:
    path = Path(orders_storage)
    old_order = {
        "id": "ord-old",
        "tenantId": settings.default_tenant_id,
        "productType": "free",
        "status": "completed",
        "paymentStatus": "free",
        "generationStatus": "completed",
        "deliveryStatus": "ready",
        "client": {"name": "Old"},
        "report": {
            "generationId": "gen-old",
            "reportId": "gen-old",
            "productType": "free",
            "title": "Бесплатный разбор",
            "generatedAt": (datetime.now(tz=UTC) - timedelta(days=120)).isoformat().replace("+00:00", "Z"),
        },
        "amount": 0,
        "currency": "RUB",
        "source": "miniapp",
        "createdAt": (datetime.now(tz=UTC) - timedelta(days=120)).isoformat().replace("+00:00", "Z"),
        "updatedAt": (datetime.now(tz=UTC) - timedelta(days=120)).isoformat().replace("+00:00", "Z"),
    }
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps([old_order]), encoding="utf-8")

    _generate_free_order(orders_storage)

    response = client.get("/api/creator/orders?period=7d&limit=10")
    assert response.status_code == 200
    ids = [item["id"] for item in response.json()["items"]]
    assert "ord-old" not in ids


def test_unknown_order_id_returns_404(orders_storage) -> None:
    response = client.get("/api/creator/orders/ord-missing")
    assert response.status_code == 404
    assert response.json()["error_code"] == "ORDER_NOT_FOUND"
