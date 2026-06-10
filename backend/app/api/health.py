from fastapi import APIRouter

router = APIRouter(tags=["health"])


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/api/platform/status")
def platform_status() -> dict[str, str | bool]:
    return {
        "ok": True,
        "service": "astro-platform-backend",
        "status": "ready",
    }
