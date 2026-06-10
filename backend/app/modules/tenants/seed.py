"""Default tenant seed data for MVP backend storage.

Source: packages/api-contracts/src/tenantRuntime.ts DEFAULT_TENANT_RUNTIME_CONFIG
(duplicated into backend/data/tenant_default_draft.json — no frontend imports).
"""

import json
from copy import deepcopy
from datetime import UTC, datetime
from pathlib import Path

from app.core.config import settings

_DEFAULT_DRAFT_PATH = Path(__file__).resolve().parents[3] / "data" / "tenant_default_draft.json"


def _utc_now_iso() -> str:
    return datetime.now(UTC).isoformat().replace("+00:00", "Z")


def load_default_draft_config() -> dict:
    with _DEFAULT_DRAFT_PATH.open(encoding="utf-8") as handle:
        return json.load(handle)


def build_default_tenant_record(now: str | None = None) -> dict:
    timestamp = now or _utc_now_iso()
    draft_config = deepcopy(load_default_draft_config())
    draft_config["tenantId"] = settings.default_tenant_id
    draft_config["updatedAt"] = timestamp

    return {
        "id": settings.default_tenant_id,
        "slug": settings.default_tenant_slug,
        "status": "active",
        "created_at": timestamp,
        "updated_at": timestamp,
        "published_at": None,
        "draft_config": draft_config,
        "published_config": None,
    }
