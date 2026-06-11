import json

import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app
from app.modules.payments.providers.robokassa import build_result_signature_base, build_robokassa_signature
from app.modules.payments.service import _build_shp_params

client = TestClient(app)

LOW_TICKET_PAYLOAD = {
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

FREE_PAYLOAD = {
    **LOW_TICKET_PAYLOAD,
    "product_type": "free",
}

TEST_MERCHANT = "demo_merchant"
TEST_PASSWORD1 = "password_one"
TEST_PASSWORD2 = "password_two"


@pytest.fixture
def checkout_storage(tmp_path, monkeypatch):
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


def _create_checkout(checkout_storage) -> dict:
    response = client.post("/api/checkout/create", json=LOW_TICKET_PAYLOAD)
    assert response.status_code == 200
    return response.json()


def _simulate_robokassa_result(payment: dict, amount: int = 2490) -> None:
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
    response = client.post(
        "/api/payments/robokassa/result",
        data={
            "OutSum": out_sum,
            "InvId": str(inv_id),
            "SignatureValue": signature_value,
            **shp_params,
        },
    )
    assert response.status_code == 200
    assert response.text == f"OK{inv_id}"


def test_checkout_create_rejects_free_product(checkout_storage):
    response = client.post("/api/checkout/create", json=FREE_PAYLOAD)
    assert response.status_code == 400
    assert response.json()["error_code"] == "CHECKOUT_FREE_PRODUCT"


def test_checkout_create_makes_pending_order(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    order_response = client.get(f"/api/creator/orders?period=90d&limit=10")
    assert order_response.status_code == 200
    order = next(item for item in order_response.json()["items"] if item["id"] == checkout["orderId"])
    assert order["generationStatus"] == "pending"
    assert order["paymentStatus"] == "pending_payment"
    assert order["status"] == "new"


def test_checkout_create_returns_robokassa_payment_url(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    assert "auth.robokassa.ru" in checkout["paymentUrl"]
    assert checkout["paymentId"]
    assert checkout["provider"] == "robokassa"


def test_checkout_status_can_generate_false_while_pending(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    status = client.get(f"/api/checkout/{checkout['orderId']}/status")
    assert status.status_code == 200
    body = status.json()
    assert body["canGenerate"] is False
    assert body["paymentStatus"] == "pending_payment"


def test_checkout_generate_rejects_unpaid_order(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    response = client.post(f"/api/checkout/{checkout['orderId']}/generate")
    assert response.status_code == 402
    assert response.json()["error_code"] == "CHECKOUT_PAYMENT_REQUIRED"


def test_simulated_result_url_marks_order_paid(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    payment = client.post("/api/payments/robokassa/create", json={"orderId": checkout["orderId"]}).json()
    _simulate_robokassa_result(payment)
    orders = client.get("/api/creator/orders?period=90d&limit=10").json()["items"]
    paid_order = next(item for item in orders if item["id"] == checkout["orderId"])
    assert paid_order["paymentStatus"] == "paid"


def test_checkout_status_can_generate_true_after_paid(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    payment = client.post("/api/payments/robokassa/create", json={"orderId": checkout["orderId"]}).json()
    _simulate_robokassa_result(payment)
    status = client.get(f"/api/checkout/{checkout['orderId']}/status").json()
    assert status["canGenerate"] is True
    assert status["paymentStatus"] == "paid"


def test_checkout_generate_after_paid_creates_generation(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    payment = client.post("/api/payments/robokassa/create", json={"orderId": checkout["orderId"]}).json()
    _simulate_robokassa_result(payment)
    generate = client.post(f"/api/checkout/{checkout['orderId']}/generate")
    assert generate.status_code == 200
    assert generate.json()["generation_id"]
    assert generate.json()["status"] == "completed"


def test_checkout_generate_does_not_create_duplicate_order(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    payment = client.post("/api/payments/robokassa/create", json={"orderId": checkout["orderId"]}).json()
    _simulate_robokassa_result(payment)
    client.post(f"/api/checkout/{checkout['orderId']}/generate")
    orders = client.get("/api/creator/orders?period=90d&limit=50").json()["items"]
    matching = [item for item in orders if item["id"] == checkout["orderId"]]
    assert len(matching) == 1


def test_checkout_order_report_linked_after_generate(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    payment = client.post("/api/payments/robokassa/create", json={"orderId": checkout["orderId"]}).json()
    _simulate_robokassa_result(payment)
    generate = client.post(f"/api/checkout/{checkout['orderId']}/generate").json()
    order = next(
        item
        for item in client.get("/api/creator/orders?period=90d&limit=50").json()["items"]
        if item["id"] == checkout["orderId"]
    )
    assert order["report"]["generationId"] == generate["generation_id"]
    assert order["generationStatus"] == "completed"


def test_checkout_generate_idempotent_when_completed(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    payment = client.post("/api/payments/robokassa/create", json={"orderId": checkout["orderId"]}).json()
    _simulate_robokassa_result(payment)
    first = client.post(f"/api/checkout/{checkout['orderId']}/generate").json()
    second = client.post(f"/api/checkout/{checkout['orderId']}/generate").json()
    assert first["generation_id"] == second["generation_id"]


def test_free_generate_path_unchanged(checkout_storage):
    response = client.post("/api/generate", json=FREE_PAYLOAD)
    assert response.status_code == 200
    order = next(
        item
        for item in client.get("/api/creator/orders?period=90d&limit=50").json()["items"]
        if item["report"]["generationId"] == response.json()["generation_id"]
    )
    assert order["paymentStatus"] == "free"
    assert order["generationStatus"] == "completed"


def test_legacy_paid_generate_still_creates_order(checkout_storage):
    response = client.post("/api/generate", json=LOW_TICKET_PAYLOAD)
    assert response.status_code == 200
    order = next(
        item
        for item in client.get("/api/creator/orders?period=90d&limit=50").json()["items"]
        if item["report"]["generationId"] == response.json()["generation_id"]
    )
    assert order["paymentStatus"] == "pending_payment"
    assert order["generationStatus"] == "completed"


def test_existing_robokassa_tests_still_pass(checkout_storage):
    generate = client.post("/api/generate", json=LOW_TICKET_PAYLOAD)
    order_id = next(
        item["id"]
        for item in client.get("/api/creator/orders?period=90d&limit=50").json()["items"]
        if item["report"]["generationId"] == generate.json()["generation_id"]
    )
    payment = client.post("/api/payments/robokassa/create", json={"orderId": order_id}).json()
    _simulate_robokassa_result(payment)
    order = next(item for item in client.get("/api/creator/orders?period=90d&limit=50").json()["items"] if item["id"] == order_id)
    assert order["paymentStatus"] == "paid"


def test_existing_finance_summary_after_checkout_payment(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    payment = client.post("/api/payments/robokassa/create", json={"orderId": checkout["orderId"]}).json()
    _simulate_robokassa_result(payment)
    summary = client.get("/api/creator/finance/summary").json()
    assert summary["grossRevenue"] > 0


def test_checkout_status_unknown_order_returns_404(checkout_storage):
    response = client.get("/api/checkout/ord-unknown999/status")
    assert response.status_code == 404
    assert response.json()["error_code"] == "ORDER_NOT_FOUND"


def test_checkout_create_robokassa_disabled_returns_provider_unavailable(checkout_storage):
    settings.robokassa_enabled = False
    response = client.post("/api/checkout/create", json=LOW_TICKET_PAYLOAD)
    assert response.status_code == 503
    assert response.json()["error_code"] == "CHECKOUT_PROVIDER_UNAVAILABLE"


def test_checkout_create_cleans_up_order_on_payment_failure(checkout_storage, monkeypatch):
    from app.main import app

    def _fail_payment(*args, **kwargs):
        raise RuntimeError("simulated payment failure")

    monkeypatch.setattr(
        "app.modules.checkout.service.create_robokassa_payment",
        _fail_payment,
    )
    fail_client = TestClient(app, raise_server_exceptions=False)
    response = fail_client.post("/api/checkout/create", json=LOW_TICKET_PAYLOAD)
    assert response.status_code == 500
    orders = fail_client.get("/api/creator/orders?period=90d&limit=50").json()["items"]
    assert orders == []


def test_checkout_duplicate_result_url_does_not_duplicate_ledger(checkout_storage):
    from pathlib import Path

    checkout = _create_checkout(checkout_storage)
    payment = client.post("/api/payments/robokassa/create", json={"orderId": checkout["orderId"]}).json()
    fields = {
        "OutSum": f"{2490:.2f}",
        "InvId": str(payment["invId"]),
    }
    shp_params = _build_shp_params(
        order_id=payment["orderId"],
        payment_id=payment["paymentId"],
        tenant_id=settings.default_tenant_id,
    )
    signature_base = build_result_signature_base(
        out_sum=fields["OutSum"],
        inv_id=int(payment["invId"]),
        password2=TEST_PASSWORD2,
        shp_params=shp_params,
    )
    signature_value = build_robokassa_signature(signature_base, "md5")
    payload = {**fields, "SignatureValue": signature_value, **shp_params}
    client.post("/api/payments/robokassa/result", data=payload)
    client.post("/api/payments/robokassa/result", data=payload)
    entries = json.loads(Path(settings.finance_ledger_storage).read_text(encoding="utf-8"))
    assert len(entries) == 3


def test_checkout_duplicate_generate_does_not_duplicate_generation(checkout_storage):
    from pathlib import Path

    checkout = _create_checkout(checkout_storage)
    payment = client.post("/api/payments/robokassa/create", json={"orderId": checkout["orderId"]}).json()
    _simulate_robokassa_result(payment)
    first = client.post(f"/api/checkout/{checkout['orderId']}/generate").json()
    before_count = len(json.loads(Path(settings.generations_storage).read_text(encoding="utf-8")))
    second = client.post(f"/api/checkout/{checkout['orderId']}/generate").json()
    after_count = len(json.loads(Path(settings.generations_storage).read_text(encoding="utf-8")))
    assert first["generation_id"] == second["generation_id"]
    assert before_count == after_count


def test_robokassa_success_redirect_does_not_enable_generation(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    success = client.get("/api/payments/robokassa/success")
    assert success.status_code == 200
    status = client.get(f"/api/checkout/{checkout['orderId']}/status").json()
    assert status["canGenerate"] is False
    assert status["paymentStatus"] == "pending_payment"


def test_robokassa_fail_redirect_does_not_mark_paid(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    fail = client.get("/api/payments/robokassa/fail")
    assert fail.status_code == 200
    status = client.get(f"/api/checkout/{checkout['orderId']}/status").json()
    assert status["canGenerate"] is False
    assert status["paymentStatus"] == "pending_payment"


def test_checkout_payment_url_has_required_params(checkout_storage):
    checkout = _create_checkout(checkout_storage)
    payment_url = checkout["paymentUrl"]
    for param in ("MerchantLogin=", "OutSum=", "InvId=", "SignatureValue="):
        assert param in payment_url
