from copy import deepcopy
from datetime import UTC, datetime

from app.core.config import settings
from app.core.errors import AppError
from app.modules.tenants.schemas import (
    CreatorTenantResponse,
    PublicTenantRuntimeResponse,
    PublishTenantResponse,
    TenantDraftResponse,
    TenantMetadata,
    TenantRuntimeConfig,
    UpdateTenantDraftRequest,
)
from app.modules.tenants.seed import build_default_tenant_record
from app.modules.tenants.store import TenantStore
from app.modules.tenants.validation import validate_for_publish


def _utc_now_iso() -> str:
    return datetime.now(UTC).isoformat().replace("+00:00", "Z")


def _record_to_metadata(record: dict) -> TenantMetadata:
    return TenantMetadata(
        id=record["id"],
        slug=record["slug"],
        status=record["status"],
        createdAt=record["created_at"],
        updatedAt=record["updated_at"],
        publishedAt=record.get("published_at"),
    )


def _config_from_record(record: dict, key: str) -> TenantRuntimeConfig:
    raw = record.get(key)
    if raw is None:
        raise AppError("TENANT_DRAFT_NOT_FOUND", "Tenant draft config not found", 404)
    return TenantRuntimeConfig.model_validate(raw)


class TenantService:
    def __init__(self, store: TenantStore | None = None) -> None:
        self.store = store or TenantStore()

    def _find_default_tenant(self) -> dict | None:
        for record in self.store.list_all():
            if record.get("id") == settings.default_tenant_id:
                return record
        return None

    def get_or_create_default_tenant(self) -> dict:
        existing = self._find_default_tenant()
        if existing is not None:
            return existing
        record = build_default_tenant_record()
        self.store.save(record)
        return record

    def get_tenant_metadata(self) -> CreatorTenantResponse:
        record = self.get_or_create_default_tenant()
        return CreatorTenantResponse(tenant=_record_to_metadata(record))

    def get_tenant_draft(self) -> TenantDraftResponse:
        record = self.get_or_create_default_tenant()
        config = _config_from_record(record, "draft_config")
        return TenantDraftResponse(
            tenantId=record["id"],
            slug=record["slug"],
            config=config,
            updatedAt=config.updated_at,
        )

    def save_tenant_draft(self, payload: UpdateTenantDraftRequest) -> TenantDraftResponse:
        record = self.get_or_create_default_tenant()
        timestamp = _utc_now_iso()
        config = payload.config.model_copy(
            update={"tenant_id": settings.default_tenant_id, "updated_at": timestamp}
        )
        config_dict = config.model_dump(by_alias=True, mode="json")
        updated = self.store.update(
            record["id"],
            {
                "draft_config": config_dict,
                "updated_at": timestamp,
            },
        )
        saved_config = TenantRuntimeConfig.model_validate(updated["draft_config"])
        return TenantDraftResponse(
            tenantId=updated["id"],
            slug=updated["slug"],
            config=saved_config,
            updatedAt=saved_config.updated_at,
        )

    def publish_tenant(self) -> PublishTenantResponse:
        record = self.get_or_create_default_tenant()
        draft_raw = record.get("draft_config")
        if draft_raw is None:
            raise AppError("TENANT_DRAFT_NOT_FOUND", "Tenant draft config not found", 404)

        config = TenantRuntimeConfig.model_validate(draft_raw)
        validate_for_publish(record["slug"], config)

        published_at = _utc_now_iso()
        published_config = deepcopy(config.model_dump(by_alias=True, mode="json"))
        published_config["updatedAt"] = published_at

        updated = self.store.update(
            record["id"],
            {
                "published_config": published_config,
                "published_at": published_at,
                "updated_at": published_at,
            },
        )
        published = TenantRuntimeConfig.model_validate(updated["published_config"])
        return PublishTenantResponse(
            tenantId=updated["id"],
            slug=updated["slug"],
            config=published,
            publishedAt=published_at,
        )

    def get_public_runtime(self, tenant_slug: str) -> PublicTenantRuntimeResponse:
        try:
            record = self.store.get_by_slug(tenant_slug)
        except AppError as exc:
            if exc.error_code == "TENANT_NOT_FOUND":
                raise AppError(
                    "TENANT_PUBLISHED_CONFIG_NOT_FOUND",
                    "Published tenant runtime config not found",
                    404,
                ) from exc
            raise

        published_raw = record.get("published_config")
        published_at = record.get("published_at")
        if published_raw is None or published_at is None:
            raise AppError(
                "TENANT_PUBLISHED_CONFIG_NOT_FOUND",
                "Published tenant runtime config not found",
                404,
            )

        config = TenantRuntimeConfig.model_validate(published_raw)
        return PublicTenantRuntimeResponse(
            tenantId=record["id"],
            slug=record["slug"],
            config=config,
            publishedAt=published_at,
        )


_default_service: TenantService | None = None


def _service() -> TenantService:
    return TenantService()


def get_tenant_metadata() -> CreatorTenantResponse:
    return _service().get_tenant_metadata()


def get_tenant_draft() -> TenantDraftResponse:
    return _service().get_tenant_draft()


def save_tenant_draft(payload: UpdateTenantDraftRequest) -> TenantDraftResponse:
    return _service().save_tenant_draft(payload)


def publish_tenant() -> PublishTenantResponse:
    return _service().publish_tenant()


def get_public_runtime(tenant_slug: str) -> PublicTenantRuntimeResponse:
    return _service().get_public_runtime(tenant_slug)
