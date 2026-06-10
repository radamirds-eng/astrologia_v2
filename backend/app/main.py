from fastapi import FastAPI

from app.api.astro import router as astro_router
from app.api.generation import router as generation_router
from app.api.health import router as health_router
from app.core.errors import register_error_handlers

app = FastAPI(
    title="Astro Platform Backend",
    version="0.0.0",
    description="Platform backend scaffold for miniapp, creator panel, admin, and webhooks.",
)

register_error_handlers(app)
app.include_router(health_router)
app.include_router(astro_router)
app.include_router(generation_router)
