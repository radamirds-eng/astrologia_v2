from app.core.config import settings
from app.modules.creator_auth.schemas import (
    CreatorPermissionsResponse,
    CreatorSessionResponse,
    CreatorSessionUser,
)

DEFAULT_CREATOR_PERMISSIONS: list[str] = [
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


def _default_user() -> CreatorSessionUser:
    return CreatorSessionUser(
        id="demo-creator",
        displayName="Demo Creator",
        email="demo@astro.local",
        role="owner",
        tenantId=settings.default_tenant_id,
    )


def get_creator_session() -> CreatorSessionResponse:
    return CreatorSessionResponse(
        user=_default_user(),
        permissions=list(DEFAULT_CREATOR_PERMISSIONS),
    )


def get_creator_permissions() -> CreatorPermissionsResponse:
    return CreatorPermissionsResponse(permissions=list(DEFAULT_CREATOR_PERMISSIONS))
