import json
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.core.errors import AppError
from app.main import app
from app.modules.finance.store import FinanceLedgerStore, PayoutRequestsStore
from app.modules.payments.store import PaymentsStore

client = TestClient(app)

MAIN_GENERATE_PAYLOAD = {
    "name": "Анна",
    "birth_date": "1998-07-23",
    "birth_time": "00:00",
    "birth_city": "Москва",
    "gender": "female",
    "product_type": "low_ticket_personal_growth",
    "language": "ru",
    "personal_request": None,
    "questionnaire_answers": [],
}


@pytest.fixture
def finance_storage(tmp_path):
    original = {
        "orders": settings.orders_storage,
        "generations": settings.generations_storage,
        "payments": settings.payments_storage,
        "ledger": settings.finance_ledger_storage,
        "payouts": settings.payout_requests_storage,
    }
    settings.orders_storage = str(tmp_path / "orders.json")
    settings.generations_storage = str(tmp_path / "generations.json")
    settings.payments_storage = str(tmp_path / "payments.json")
    settings.finance_ledger_storage = str(tmp_path / "finance_ledger.json")
    settings.payout_requests_storage = str(tmp_path / "payout_requests.json")
    yield tmp_path
    settings.orders_storage = original["orders"]
    settings.generations_storage = original["generations"]
    settings.payments_storage = original["payments"]
    settings.finance_ledger_storage = original["ledger"]
    settings.payout_requests_storage = original["payouts"]


def _generate_paid_order(finance_storage) -> dict:
    response = client.post("/api/generate", json=MAIN_GENERATE_PAYLOAD)
    assert response.status_code == 200
    generation_id = response.json()["generation_id"]
    orders_response = client.get("/api/creator/orders?period=90d&limit=10")
    assert orders_response.status_code == 200
    items = orders_response.json()["items"]
    order = next(item for item in items if item["report"]["generationId"] == generation_id)
    assert order["paymentStatus"] == "pending_payment"
    return order


def _create_and_complete_payment(order_id: str) -> dict:
    create_response = client.post("/api/payments/manual/create", json={"orderId": order_id})
    assert create_response.status_code == 200
    payment = create_response.json()["payment"]
    complete_response = client.post(
        "/api/payments/manual/complete",
        json={"paymentId": payment["id"]},
    )
    assert complete_response.status_code == 200
    return complete_response.json()["payment"]


def test_payments_store_handles_missing_file(tmp_path) -> None:
    path = tmp_path / "missing" / "payments.json"
    store = PaymentsStore(path=path)
    assert store.list_all() == []


def test_payments_store_handles_empty_file(tmp_path) -> None:
    path = tmp_path / "payments.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("", encoding="utf-8")
    store = PaymentsStore(path=path)
    assert store.list_all() == []


def test_payments_store_returns_controlled_error_on_invalid_json(tmp_path) -> None:
    path = tmp_path / "payments.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("{invalid", encoding="utf-8")
    store = PaymentsStore(path=path)
    with pytest.raises(AppError) as exc_info:
        store.list_all()
    assert exc_info.value.error_code == "PAYMENTS_STORAGE_FAILED"


def test_finance_ledger_store_handles_missing_file(tmp_path) -> None:
    path = tmp_path / "missing" / "finance_ledger.json"
    store = FinanceLedgerStore(path=path)
    assert store.list_all() == []


def test_manual_payment_create_for_pending_order(finance_storage) -> None:
    order = _generate_paid_order(finance_storage)
    response = client.post("/api/payments/manual/create", json={"orderId": order["id"]})
    assert response.status_code == 200
    payment = response.json()["payment"]
    assert payment["orderId"] == order["id"]
    assert payment["status"] == "pending"
    assert payment["provider"] == "manual_mock"
    assert payment["amount"] == order["amount"]


def test_manual_payment_complete_updates_order_payment_status(finance_storage) -> None:
    order = _generate_paid_order(finance_storage)
    payment = _create_and_complete_payment(order["id"])
    assert payment["status"] == "paid"
    assert payment["paidAt"]

    order_response = client.get(f"/api/creator/orders/{order['id']}")
    assert order_response.status_code == 200
    assert order_response.json()["order"]["paymentStatus"] == "paid"


def test_manual_payment_complete_appends_ledger_entries(finance_storage) -> None:
    order = _generate_paid_order(finance_storage)
    _create_and_complete_payment(order["id"])

    ledger_path = Path(settings.finance_ledger_storage)
    entries = json.loads(ledger_path.read_text(encoding="utf-8"))
    types = {entry["type"] for entry in entries}
    assert types == {"gross_revenue", "platform_fee", "creator_share"}


def test_manual_payment_create_rejects_duplicate_pending_payment(finance_storage) -> None:
    order = _generate_paid_order(finance_storage)
    first = client.post("/api/payments/manual/create", json={"orderId": order["id"]})
    assert first.status_code == 200
    second = client.post("/api/payments/manual/create", json={"orderId": order["id"]})
    assert second.status_code == 409
    assert second.json()["error_code"] == "PAYMENT_ALREADY_PENDING"


def test_finance_summary_reflects_completed_payment(finance_storage) -> None:
    order = _generate_paid_order(finance_storage)
    _create_and_complete_payment(order["id"])

    summary = client.get("/api/creator/finance/summary")
    assert summary.status_code == 200
    body = summary.json()
    assert body["grossRevenue"] == order["amount"]
    assert body["platformFee"] == round(order["amount"] * settings.platform_fee_rate)
    assert body["creatorShare"] == order["amount"] - body["platformFee"]
    assert body["availableBalance"] == body["creatorShare"]


def test_finance_transactions_list_returns_ledger_entries(finance_storage) -> None:
    order = _generate_paid_order(finance_storage)
    _create_and_complete_payment(order["id"])

    response = client.get("/api/creator/finance/transactions?limit=10")
    assert response.status_code == 200
    body = response.json()
    assert body["total"] == 3
    assert len(body["items"]) == 3


def test_payout_request_created_successfully(finance_storage) -> None:
    order = _generate_paid_order(finance_storage)
    _create_and_complete_payment(order["id"])

    response = client.post(
        "/api/creator/finance/payout-requests",
        json={"amount": 1000, "note": "Pilot payout"},
    )
    assert response.status_code == 200
    payout = response.json()["payoutRequest"]
    assert payout["status"] == "requested"
    assert payout["amount"] == 1000


def test_payout_request_reduces_available_balance(finance_storage) -> None:
    order = _generate_paid_order(finance_storage)
    payment = _create_and_complete_payment(order["id"])

    before = client.get("/api/creator/finance/summary").json()
    assert before["availableBalance"] == payment["creatorShare"]

    client.post("/api/creator/finance/payout-requests", json={"amount": 500})

    after = client.get("/api/creator/finance/summary").json()
    assert after["pendingBalance"] == 500
    assert after["availableBalance"] == before["availableBalance"] - 500


def test_manual_payment_create_unknown_order_returns_404(finance_storage) -> None:
    response = client.post("/api/payments/manual/create", json={"orderId": "ord-missing"})
    assert response.status_code == 404
    assert response.json()["error_code"] == "ORDER_NOT_FOUND"


def test_manual_payment_complete_unknown_payment_returns_404(finance_storage) -> None:
    response = client.post("/api/payments/manual/complete", json={"paymentId": "pay-missing"})
    assert response.status_code == 404
    assert response.json()["error_code"] == "PAYMENT_NOT_FOUND"


def test_manual_payment_create_rejects_free_order(finance_storage) -> None:
    free_payload = {**MAIN_GENERATE_PAYLOAD, "product_type": "free"}
    generate = client.post("/api/generate", json=free_payload)
    assert generate.status_code == 200
    generation_id = generate.json()["generation_id"]
    orders = client.get("/api/creator/orders?period=90d&limit=10").json()["items"]
    order = next(item for item in orders if item["report"]["generationId"] == generation_id)

    response = client.post("/api/payments/manual/create", json={"orderId": order["id"]})
    assert response.status_code == 400
    assert response.json()["error_code"] == "PAYMENT_NOT_ALLOWED"


def test_payout_requests_store_returns_controlled_error_on_invalid_json(tmp_path) -> None:
    path = tmp_path / "payout_requests.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("{invalid", encoding="utf-8")
    store = PayoutRequestsStore(path=path)
    with pytest.raises(AppError) as exc_info:
        store.list_all()
    assert exc_info.value.error_code == "PAYOUT_REQUESTS_STORAGE_FAILED"
