from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app

client = TestClient(app)

TARGET_PERMISSIONS = [
    "view_dashboard",
    "edit_settings",
    "publish_tenant",
    "view_analytics",
    "view_finance",
    "view_orders",
    "manage_payouts",
    "manage_platform_settings",
    "view_audit_log",
]


def test_get_creator_session_returns_200() -> None:
    response = client.get("/api/creator/session")
    assert response.status_code == 200


def test_creator_session_includes_user_metadata() -> None:
    response = client.get("/api/creator/session")
    data = response.json()
    assert data["user"]["id"] == "demo-creator"
    assert data["user"]["role"] == "owner"
    assert data["user"]["tenantId"] == settings.default_tenant_id


def test_creator_session_includes_view_orders() -> None:
    response = client.get("/api/creator/session")
    assert "view_orders" in response.json()["permissions"]


def test_get_creator_permissions_returns_200() -> None:
    response = client.get("/api/creator/permissions")
    assert response.status_code == 200


def test_creator_permissions_include_all_target_keys() -> None:
    response = client.get("/api/creator/permissions")
    permissions = response.json()["permissions"]
    assert permissions == TARGET_PERMISSIONS


def test_creator_permissions_exclude_legacy_keys() -> None:
    response = client.get("/api/creator/permissions")
    permissions = response.json()["permissions"]
    assert "view_overview" not in permissions
    assert "manage_settings" not in permissions
