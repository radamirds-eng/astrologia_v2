from typing import Literal

from pydantic import Field

from app.modules.tenants.schemas import CamelModel

CreatorRole = Literal["owner", "admin", "editor", "viewer"]
CreatorPermission = Literal[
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


class CreatorSessionUser(CamelModel):
    id: str
    display_name: str = Field(alias="displayName")
    email: str
    role: CreatorRole
    tenant_id: str = Field(alias="tenantId")


class CreatorSessionResponse(CamelModel):
    user: CreatorSessionUser
    permissions: list[CreatorPermission]


class CreatorPermissionsResponse(CamelModel):
    permissions: list[CreatorPermission]
