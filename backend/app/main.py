from fastapi import FastAPI

from app.api.health import router as health_router

app = FastAPI(
    title="Astro Platform Backend",
    version="0.0.0",
    description="Platform backend scaffold for miniapp, creator panel, admin, and webhooks.",
)

app.include_router(health_router)
