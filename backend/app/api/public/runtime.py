from fastapi import APIRouter

from app.modules.tenants import get_public_runtime
from app.modules.tenants.schemas import PublicTenantRuntimeResponse

router = APIRouter(tags=["public-tenant"])


@router.get(
    "/api/public/tenants/{tenant_slug}/runtime",
    response_model=PublicTenantRuntimeResponse,
    response_model_by_alias=True,
)
def public_tenant_runtime(tenant_slug: str) -> PublicTenantRuntimeResponse:
    return get_public_runtime(tenant_slug)
