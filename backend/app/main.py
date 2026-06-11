from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.analytics.events import router as analytics_events_router
from app.api.astro import router as astro_router
from app.api.checkout import router as checkout_router
from app.api.creator.analytics import router as creator_analytics_router
from app.api.creator.finance import router as creator_finance_router
from app.api.creator.orders import router as creator_orders_router
from app.api.creator.reports import router as creator_reports_router
from app.api.creator.session import router as creator_session_router
from app.api.creator.tenant import router as creator_tenant_router
from app.api.generation import router as generation_router
from app.api.health import router as health_router
from app.api.miniapp import router as miniapp_router
from app.api.payments.manual import router as payments_manual_router
from app.api.payments.robokassa import router as payments_robokassa_router
from app.api.public.runtime import router as public_runtime_router
from app.core.config import settings
from app.core.errors import register_error_handlers


def create_app() -> FastAPI:
    app = FastAPI(
        title="Astro Platform Backend",
        version=settings.api_version,
        description="Platform backend scaffold for miniapp, creator panel, admin, and webhooks.",
    )

    register_error_handlers(app)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_allowed_origins_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.include_router(health_router)
    app.include_router(astro_router)
    app.include_router(generation_router)
    app.include_router(checkout_router)
    app.include_router(miniapp_router)
    app.include_router(creator_tenant_router)
    app.include_router(creator_session_router)
    app.include_router(creator_analytics_router)
    app.include_router(creator_orders_router)
    app.include_router(creator_reports_router)
    app.include_router(creator_finance_router)
    app.include_router(payments_manual_router)
    app.include_router(payments_robokassa_router)
    app.include_router(analytics_events_router)
    app.include_router(public_runtime_router)
    return app


app = create_app()
