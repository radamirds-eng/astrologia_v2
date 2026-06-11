import json
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app
from app.modules.payments.providers.robokassa import (
    build_payment_signature_base,
    build_result_signature_base,
    build_robokassa_signature,
)
from app.modules.payments.service import _build_shp_params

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

TEST_MERCHANT = "demo_merchant"
TEST_PASSWORD1 = "password_one"
TEST_PASSWORD2 = "password_two"


@pytest.fixture
def robokassa_storage(tmp_path, monkeypatch):
    original = {
        "orders": settings.orders_storage,
        "generations": settings.generations_storage,
        "payments": settings.payments_storage,
        "ledger": settings.finance_ledger_storage,
        "payouts": settings.payout_requests_storage,
        "enabled": settings.robokassa_enabled,
        "login": settings.robokassa_merchant_login,
        "password1": settings.robokassa_password1,
        "password2": settings.robokassa_password2,
        "test_mode": settings.robokassa_test_mode,
        "algorithm": settings.robokassa_hash_algorithm,
    }
    settings.orders_storage = str(tmp_path / "orders.json")
    settings.generations_storage = str(tmp_path / "generations.json")
    settings.payments_storage = str(tmp_path / "payments.json")
    settings.finance_ledger_storage = str(tmp_path / "finance_ledger.json")
    settings.payout_requests_storage = str(tmp_path / "payout_requests.json")
    settings.robokassa_enabled = True
    settings.robokassa_merchant_login = TEST_MERCHANT
    settings.robokassa_password1 = TEST_PASSWORD1
    settings.robokassa_password2 = TEST_PASSWORD2
    settings.robokassa_test_mode = True
    settings.robokassa_hash_algorithm = "md5"
    yield tmp_path
    settings.orders_storage = original["orders"]
    settings.generations_storage = original["generations"]
    settings.payments_storage = original["payments"]
    settings.finance_ledger_storage = original["ledger"]
    settings.payout_requests_storage = original["payouts"]
    settings.robokassa_enabled = original["enabled"]
    settings.robokassa_merchant_login = original["login"]
    settings.robokassa_password1 = original["password1"]
    settings.robokassa_password2 = original["password2"]
    settings.robokassa_test_mode = original["test_mode"]
    settings.robokassa_hash_algorithm = original["algorithm"]


def _generate_paid_order(robokassa_storage) -> dict:
    response = client.post("/api/generate", json=MAIN_GENERATE_PAYLOAD)
    assert response.status_code == 200
    generation_id = response.json()["generation_id"]
    orders_response = client.get("/api/creator/orders?period=90d&limit=10")
    assert orders_response.status_code == 200
    items = orders_response.json()["items"]
    return next(item for item in items if item["report"]["generationId"] == generation_id)


def _create_robokassa_payment(order_id: str) -> dict:
    response = client.post("/api/payments/robokassa/create", json={"orderId": order_id})
    assert response.status_code == 200
    return response.json()


def _build_valid_result_fields(payment: dict, amount: int) -> dict[str, str]:
    out_sum = f"{amount:.2f}"
    inv_id = int(payment["invId"])
    shp_params = _build_shp_params(
        order_id=payment["orderId"],
        payment_id=payment["paymentId"],
        tenant_id=settings.default_tenant_id,
    )
    signature_base = build_result_signature_base(
        out_sum=out_sum,
        inv_id=inv_id,
        password2=TEST_PASSWORD2,
        shp_params=shp_params,
    )
    signature_value = build_robokassa_signature(signature_base, "md5")
    return {
        "OutSum": out_sum,
        "InvId": str(inv_id),
        "SignatureValue": signature_value,
        **shp_params,
    }


def test_payment_request_signature_uses_password_one() -> None:
    shp_params = {
        "Shp_orderId": "ord-1",
        "Shp_paymentId": "pay-1",
        "Shp_tenantId": "demo-tenant",
    }
    base = build_payment_signature_base(
        merchant_login=TEST_MERCHANT,
        out_sum="2490.00",
        inv_id=1001,
        password1=TEST_PASSWORD1,
        shp_params=shp_params,
    )
    assert TEST_PASSWORD1 in base
    assert TEST_PASSWORD2 not in base


def test_result_url_signature_verification_uses_password_two() -> None:
    shp_params = {
        "Shp_orderId": "ord-1",
        "Shp_paymentId": "pay-1",
        "Shp_tenantId": "demo-tenant",
    }
    base = build_result_signature_base(
        out_sum="2490.00",
        inv_id=1001,
        password2=TEST_PASSWORD2,
        shp_params=shp_params,
    )
    assert TEST_PASSWORD2 in base
    assert TEST_PASSWORD1 not in base


def test_shp_params_are_sorted_alphabetically_in_signature_base() -> None:
    shp_params = {
        "Shp_tenantId": "demo-tenant",
        "Shp_orderId": "ord-1",
        "Shp_paymentId": "pay-1",
    }
    base = build_payment_signature_base(
        merchant_login=TEST_MERCHANT,
        out_sum="2490.00",
        inv_id=1001,
        password1=TEST_PASSWORD1,
        shp_params=shp_params,
    )
    assert base.endswith("Shp_orderId=ord-1:Shp_paymentId=pay-1:Shp_tenantId=demo-tenant")


def test_create_robokassa_payment_for_paid_order_returns_payment_url(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    payment = _create_robokassa_payment(order["id"])
    assert "auth.robokassa.ru" in payment["paymentUrl"]
    assert payment["provider"] == "robokassa"
    assert payment["invId"] > 0


def test_create_robokassa_payment_rejects_free_order(robokassa_storage) -> None:
    free_payload = {**MAIN_GENERATE_PAYLOAD, "product_type": "free"}
    generate = client.post("/api/generate", json=free_payload)
    assert generate.status_code == 200
    generation_id = generate.json()["generation_id"]
    orders = client.get("/api/creator/orders?period=90d&limit=10").json()["items"]
    order = next(item for item in orders if item["report"]["generationId"] == generation_id)
    response = client.post("/api/payments/robokassa/create", json={"orderId": order["id"]})
    assert response.status_code == 400
    assert response.json()["error_code"] == "PAYMENT_NOT_ALLOWED"


def test_create_robokassa_payment_rejects_unknown_order(robokassa_storage) -> None:
    response = client.post("/api/payments/robokassa/create", json={"orderId": "ord-missing"})
    assert response.status_code == 404
    assert response.json()["error_code"] == "ORDER_NOT_FOUND"


def test_create_robokassa_payment_requires_config_when_enabled(robokassa_storage, monkeypatch) -> None:
    monkeypatch.setattr(settings, "robokassa_password1", "")
    order = _generate_paid_order(robokassa_storage)
    response = client.post("/api/payments/robokassa/create", json={"orderId": order["id"]})
    assert response.status_code == 503
    assert response.json()["error_code"] == "ROBOKASSA_NOT_CONFIGURED"


def test_valid_result_url_marks_payment_paid(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    payment = _create_robokassa_payment(order["id"])
    result = client.post(
        "/api/payments/robokassa/result",
        data=_build_valid_result_fields(payment, order["amount"]),
    )
    assert result.status_code == 200
    assert result.text == f"OK{payment['invId']}"


def test_valid_result_url_updates_order_payment_status_to_paid(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    payment = _create_robokassa_payment(order["id"])
    client.post(
        "/api/payments/robokassa/result",
        data=_build_valid_result_fields(payment, order["amount"]),
    )
    order_response = client.get(f"/api/creator/orders/{order['id']}")
    assert order_response.json()["order"]["paymentStatus"] == "paid"


def test_valid_result_url_writes_ledger_entries(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    payment = _create_robokassa_payment(order["id"])
    client.post(
        "/api/payments/robokassa/result",
        data=_build_valid_result_fields(payment, order["amount"]),
    )
    entries = json.loads(Path(settings.finance_ledger_storage).read_text(encoding="utf-8"))
    assert len(entries) == 3


def test_duplicate_valid_result_url_is_idempotent(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    payment = _create_robokassa_payment(order["id"])
    fields = _build_valid_result_fields(payment, order["amount"])
    first = client.post("/api/payments/robokassa/result", data=fields)
    second = client.post("/api/payments/robokassa/result", data=fields)
    assert first.text == second.text == f"OK{payment['invId']}"


def test_invalid_result_url_signature_does_not_update_payment(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    payment = _create_robokassa_payment(order["id"])
    fields = _build_valid_result_fields(payment, order["amount"])
    fields["SignatureValue"] = "INVALID"
    response = client.post("/api/payments/robokassa/result", data=fields)
    assert response.status_code == 400
    payments = json.loads(Path(settings.payments_storage).read_text(encoding="utf-8"))
    assert payments[0]["status"] == "pending"


def test_amount_mismatch_does_not_update_payment(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    payment = _create_robokassa_payment(order["id"])
    fields = _build_valid_result_fields(payment, order["amount"])
    fields["OutSum"] = "1.00"
    fields["SignatureValue"] = build_robokassa_signature(
        build_result_signature_base(
            out_sum="1.00",
            inv_id=payment["invId"],
            password2=TEST_PASSWORD2,
            shp_params={
                "Shp_orderId": payment["orderId"],
                "Shp_paymentId": payment["paymentId"],
                "Shp_tenantId": settings.default_tenant_id,
            },
        ),
        "md5",
    )
    response = client.post("/api/payments/robokassa/result", data=fields)
    assert response.status_code == 400
    assert response.json()["error_code"] == "ROBOKASSA_AMOUNT_MISMATCH"


def test_success_url_does_not_mark_payment_paid(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    payment = _create_robokassa_payment(order["id"])
    response = client.get("/api/payments/robokassa/success")
    assert response.status_code == 200
    assert response.json()["status"] == "success_redirect_received"
    payments = json.loads(Path(settings.payments_storage).read_text(encoding="utf-8"))
    assert payments[0]["status"] == "pending"
    assert payment["paymentId"] == payments[0]["id"]


def test_fail_url_does_not_mark_payment_paid(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    _create_robokassa_payment(order["id"])
    response = client.get("/api/payments/robokassa/fail")
    assert response.status_code == 200
    assert response.json()["status"] == "fail_redirect_received"
    payments = json.loads(Path(settings.payments_storage).read_text(encoding="utf-8"))
    assert payments[0]["status"] == "pending"


def test_manual_payment_tests_still_pass(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    create = client.post("/api/payments/manual/create", json={"orderId": order["id"]})
    assert create.status_code == 200
    payment_id = create.json()["payment"]["id"]
    complete = client.post("/api/payments/manual/complete", json={"paymentId": payment_id})
    assert complete.status_code == 200
    assert complete.json()["payment"]["status"] == "paid"


def test_orders_and_finance_endpoints_still_work(robokassa_storage) -> None:
    order = _generate_paid_order(robokassa_storage)
    orders = client.get("/api/creator/orders?limit=5")
    assert orders.status_code == 200
    assert any(item["id"] == order["id"] for item in orders.json()["items"])
    summary = client.get("/api/creator/finance/summary")
    assert summary.status_code == 200
