import json
from copy import deepcopy

import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app
from app.modules.tenants.seed import load_default_draft_config
from app.modules.tenants.store import TenantStore

client = TestClient(app)


def _set_tenants_storage(tmp_path) -> str:
    return str(tmp_path / "tenants.json")


def _draft_payload(**overrides) -> dict:
    config = deepcopy(load_default_draft_config())
    config.update(overrides)
    return {"config": config}


@pytest.fixture
def tenants_storage(tmp_path):
    original = settings.tenants_storage
    settings.tenants_storage = _set_tenants_storage(tmp_path)
    yield settings.tenants_storage
    settings.tenants_storage = original


def test_get_creator_tenant_returns_default_metadata(tenants_storage) -> None:
    response = client.get("/api/creator/tenant")
    assert response.status_code == 200
    data = response.json()
    assert data["tenant"]["id"] == settings.default_tenant_id
    assert data["tenant"]["slug"] == settings.default_tenant_slug
    assert data["tenant"]["status"] == "active"
    assert "createdAt" in data["tenant"]
    assert "updatedAt" in data["tenant"]
    assert data["tenant"]["publishedAt"] is None


def test_get_creator_tenant_draft_seeds_and_returns_draft(tenants_storage) -> None:
    response = client.get("/api/creator/tenant/draft")
    assert response.status_code == 200
    data = response.json()
    assert data["tenantId"] == settings.default_tenant_id
    assert data["slug"] == settings.default_tenant_slug
    assert data["status"] == "draft"
    assert data["config"]["tenantId"] == settings.default_tenant_id
    assert data["config"]["design"]["activeDesignId"] == "wireframe"
    assert len(data["config"]["products"]) == 5


def test_put_creator_tenant_draft_persists_draft(tenants_storage) -> None:
    payload = _draft_payload()
    payload["config"]["brand"]["brandName"] = "Updated Brand"
    response = client.put("/api/creator/tenant/draft", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["config"]["brand"]["brandName"] == "Updated Brand"

    stored = json.loads(open(tenants_storage, encoding="utf-8").read())
    assert stored[0]["draft_config"]["brand"]["brandName"] == "Updated Brand"


def test_post_creator_tenant_publish_publishes_draft(tenants_storage) -> None:
    client.get("/api/creator/tenant/draft")
    response = client.post("/api/creator/tenant/publish")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "published"
    assert data["tenantId"] == settings.default_tenant_id
    assert data["publishedAt"]
    assert data["config"]["design"]["activeDesignId"] == "wireframe"


def test_public_runtime_returns_published_config(tenants_storage) -> None:
    client.get("/api/creator/tenant/draft")
    client.post("/api/creator/tenant/publish")
    response = client.get(f"/api/public/tenants/{settings.default_tenant_slug}/runtime")
    assert response.status_code == 200
    data = response.json()
    assert data["tenantId"] == settings.default_tenant_id
    assert data["slug"] == settings.default_tenant_slug
    assert data["publishedAt"]
    assert data["config"]["tenantId"] == settings.default_tenant_id


def test_public_runtime_returns_404_before_publish(tenants_storage) -> None:
    client.get("/api/creator/tenant/draft")
    response = client.get(f"/api/public/tenants/{settings.default_tenant_slug}/runtime")
    assert response.status_code == 404
    assert response.json()["error_code"] == "TENANT_PUBLISHED_CONFIG_NOT_FOUND"


def test_publish_rejects_invalid_slug(tenants_storage) -> None:
    client.get("/api/creator/tenant/draft")
    store = TenantStore()
    record = store.get(settings.default_tenant_id)
    store.update(settings.default_tenant_id, {"slug": "Invalid Slug!"})
    response = client.post("/api/creator/tenant/publish")
    assert response.status_code == 400
    assert response.json()["error_code"] == "TENANT_INVALID_SLUG"
    store.update(settings.default_tenant_id, {"slug": record["slug"]})


def test_publish_rejects_unsupported_design_preset(tenants_storage) -> None:
    payload = _draft_payload()
    payload["config"]["design"]["activeDesignId"] = "unknown_design"
    client.put("/api/creator/tenant/draft", json=payload)
    response = client.post("/api/creator/tenant/publish")
    assert response.status_code == 400
    assert response.json()["error_code"] == "TENANT_UNSUPPORTED_DESIGN"


def test_publish_rejects_no_enabled_products(tenants_storage) -> None:
    payload = _draft_payload()
    for product in payload["config"]["products"]:
        product["enabled"] = False
    client.put("/api/creator/tenant/draft", json=payload)
    response = client.post("/api/creator/tenant/publish")
    assert response.status_code == 400
    assert response.json()["error_code"] == "TENANT_NO_ENABLED_PRODUCTS"


def test_tenant_store_handles_missing_file(tmp_path) -> None:
    path = tmp_path / "missing" / "tenants.json"
    store = TenantStore(path=path)
    assert store.list_all() == []


def test_tenant_store_handles_empty_file(tmp_path) -> None:
    path = tmp_path / "tenants.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("", encoding="utf-8")
    store = TenantStore(path=path)
    assert store.list_all() == []


def test_tenant_store_returns_controlled_error_on_invalid_json(tmp_path) -> None:
    path = tmp_path / "tenants.json"
    path.write_text("{not-json", encoding="utf-8")
    store = TenantStore(path=path)
    with pytest.raises(Exception) as exc_info:
        store.list_all()
    assert exc_info.value.error_code == "TENANT_STORAGE_FAILED"


def test_no_backend_test_imports_frontend_app_code() -> None:
    import app.modules.tenants.seed as seed_module
    import app.modules.tenants.service as service_module

    assert "apps" not in seed_module.__file__
    assert "apps" not in service_module.__file__
