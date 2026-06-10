from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_platform_status_endpoint() -> None:
    response = client.get("/api/platform/status")
    assert response.status_code == 200
    assert response.json() == {
        "ok": True,
        "service": "astro-platform-backend",
        "status": "ready",
    }
