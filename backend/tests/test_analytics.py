from datetime import UTC, datetime

import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.core.errors import AppError
from app.main import app
from app.modules.analytics.store import AnalyticsStore

client = TestClient(app)


def _now_iso() -> str:
    return datetime.now(tz=UTC).replace(microsecond=0).isoformat().replace("+00:00", "Z")


@pytest.fixture
def analytics_storage(tmp_path):
    original_storage = settings.analytics_storage
    settings.analytics_storage = str(tmp_path / "analytics_events.json")
    yield settings.analytics_storage
    settings.analytics_storage = original_storage


def _valid_event(**overrides) -> dict:
    payload = {
        "eventName": "app_open",
        "tenantId": settings.default_tenant_id,
        "anonymousSessionId": "anon_test",
        "occurredAt": _now_iso(),
        "source": "miniapp",
    }
    payload.update(overrides)
    return payload


def _ingest(events: list[dict]) -> dict:
    response = client.post("/api/analytics/events", json={"events": events})
    assert response.status_code == 200
    return response.json()


def test_post_analytics_events_accepts_valid_event(analytics_storage) -> None:
    response = client.post("/api/analytics/events", json={"events": [_valid_event()]})
    assert response.status_code == 200


def test_ingest_response_returns_accepted_count(analytics_storage) -> None:
    data = _ingest([_valid_event(), _valid_event(eventName="product_view", productType="free")])
    assert data["accepted"] == 2


def test_ingest_rejects_empty_events_list(analytics_storage) -> None:
    response = client.post("/api/analytics/events", json={"events": []})
    assert response.status_code == 400
    assert response.json()["error_code"] == "EMPTY_EVENTS"


def test_ingest_rejects_invalid_event_name(analytics_storage) -> None:
    response = client.post(
        "/api/analytics/events",
        json={"events": [_valid_event(eventName="unknown_event")]},
    )
    assert response.status_code == 400
    assert response.json()["error_code"] == "INVALID_EVENT_NAME"


def test_summary_returns_counts_after_ingest(analytics_storage) -> None:
    _ingest(
        [
            _valid_event(),
            _valid_event(eventName="product_view", productType="free"),
            _valid_event(eventName="form_start", productType="free"),
            _valid_event(eventName="report_generated", productType="free"),
        ]
    )

    response = client.get("/api/creator/analytics/summary?period=7d")
    assert response.status_code == 200
    data = response.json()
    assert data["miniAppOpens"] == 1
    assert data["productViews"] == 1
    assert data["formStarts"] == 1
    assert data["reportsGenerated"] == 1
    assert data["tenantId"] == settings.default_tenant_id


def test_timeseries_returns_points_after_ingest(analytics_storage) -> None:
    _ingest(
        [
            _valid_event(),
            _valid_event(eventName="form_submit"),
            _valid_event(eventName="report_generated", productType="free"),
        ]
    )

    response = client.get("/api/creator/analytics/timeseries?period=7d")
    assert response.status_code == 200
    points = response.json()["points"]
    assert len(points) == 1
    assert points[0]["appOpen"] == 1
    assert points[0]["formSubmit"] == 1
    assert points[0]["reportGenerated"] == 1


def test_product_metrics_group_by_product_type(analytics_storage) -> None:
    _ingest(
        [
            _valid_event(eventName="product_view", productType="free"),
            _valid_event(eventName="product_view", productType="main_product"),
            _valid_event(eventName="form_start", productType="free"),
            _valid_event(eventName="report_generated", productType="free"),
        ]
    )

    response = client.get("/api/creator/analytics/products?period=7d")
    assert response.status_code == 200
    products = {item["productType"]: item for item in response.json()["products"]}
    assert products["free"]["productViews"] == 1
    assert products["free"]["formStarts"] == 1
    assert products["free"]["reportsGenerated"] == 1
    assert products["main_product"]["productViews"] == 1


def test_analytics_store_handles_missing_file(tmp_path) -> None:
    path = tmp_path / "missing" / "analytics_events.json"
    store = AnalyticsStore(path=path)
    assert store.list_all() == []


def test_analytics_store_handles_empty_file(tmp_path) -> None:
    path = tmp_path / "analytics_events.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("", encoding="utf-8")
    store = AnalyticsStore(path=path)
    assert store.list_all() == []


def test_analytics_store_returns_controlled_error_on_invalid_json(tmp_path) -> None:
    path = tmp_path / "analytics_events.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("{invalid", encoding="utf-8")
    store = AnalyticsStore(path=path)
    with pytest.raises(AppError) as exc_info:
        store.list_all()
    assert exc_info.value.error_code == "ANALYTICS_STORAGE_FAILED"
