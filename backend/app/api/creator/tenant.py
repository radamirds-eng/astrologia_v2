from fastapi import APIRouter

from app.modules.tenants import get_tenant_draft, get_tenant_metadata, publish_tenant, save_tenant_draft
from app.modules.tenants.schemas import (
    CreatorTenantResponse,
    PublishTenantResponse,
    TenantDraftResponse,
    UpdateTenantDraftRequest,
)

router = APIRouter(tags=["creator-tenant"])


@router.get(
    "/api/creator/tenant",
    response_model=CreatorTenantResponse,
    response_model_by_alias=True,
)
def creator_tenant_metadata() -> CreatorTenantResponse:
    return get_tenant_metadata()


@router.get(
    "/api/creator/tenant/draft",
    response_model=TenantDraftResponse,
    response_model_by_alias=True,
)
def creator_tenant_draft_get() -> TenantDraftResponse:
    return get_tenant_draft()


@router.put(
    "/api/creator/tenant/draft",
    response_model=TenantDraftResponse,
    response_model_by_alias=True,
)
def creator_tenant_draft_put(payload: UpdateTenantDraftRequest) -> TenantDraftResponse:
    return save_tenant_draft(payload)


@router.post(
    "/api/creator/tenant/publish",
    response_model=PublishTenantResponse,
    response_model_by_alias=True,
)
def creator_tenant_publish() -> PublishTenantResponse:
    return publish_tenant()
