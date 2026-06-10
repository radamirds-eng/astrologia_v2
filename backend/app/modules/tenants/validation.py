import re

from app.core.errors import AppError
from app.modules.products import PRODUCT_REGISTRY
from app.modules.tenants.schemas import TenantRuntimeConfig

SUPPORTED_DESIGN_IDS = frozenset(
    {
        "wireframe",
        "cosmic_editorial",
        "dark_feminine_luxury",
        "soft_pink_feminine",
        "lunar_alchemy",
        "sky_clarity_modern",
    }
)

_SLUG_PATTERN = re.compile(r"^[a-z0-9-]+$")


def validate_slug(slug: str) -> None:
    if not slug or not slug.strip():
        raise AppError("TENANT_INVALID_SLUG", "Tenant slug is required", 400)
    if not _SLUG_PATTERN.fullmatch(slug):
        raise AppError(
            "TENANT_INVALID_SLUG",
            "Tenant slug must contain only lowercase letters, numbers, and hyphens",
            400,
        )


def validate_for_publish(slug: str, config: TenantRuntimeConfig | None) -> None:
    validate_slug(slug)

    if config is None:
        raise AppError("TENANT_DRAFT_NOT_FOUND", "Tenant draft config not found", 404)

    design_id = config.design.active_design_id
    if design_id not in SUPPORTED_DESIGN_IDS:
        raise AppError(
            "TENANT_UNSUPPORTED_DESIGN",
            f"Unsupported design preset id: {design_id}",
            400,
        )

    enabled_products = [product for product in config.products if product.enabled]
    if not enabled_products:
        raise AppError(
            "TENANT_NO_ENABLED_PRODUCTS",
            "At least one product must be enabled before publish",
            400,
        )

    for product in config.products:
        if product.product_type not in PRODUCT_REGISTRY:
            raise AppError(
                "TENANT_VALIDATION_FAILED",
                f"Unknown product type: {product.product_type}",
                400,
            )

    if not config.brand.brand_name.strip() or not config.brand.app_name.strip():
        raise AppError(
            "TENANT_VALIDATION_FAILED",
            "Brand name and app name must not be empty",
            400,
        )

    if config.payments.payments_enabled and config.payments.provider_status != "active":
        raise AppError(
            "TENANT_VALIDATION_FAILED",
            "Payments cannot be enabled until provider status is active",
            400,
        )
