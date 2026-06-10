from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field

TenantStatus = Literal["active", "disabled"]
TenantCurrency = Literal["RUB", "EUR", "USD"]
PaymentProviderStatus = Literal["not_configured", "pending", "active"]
ProductType = Literal[
    "free",
    "low_ticket_personal_growth",
    "low_ticket_money",
    "low_ticket_relationships",
    "main_product",
]


class CamelModel(BaseModel):
    model_config = ConfigDict(populate_by_name=True, ser_json_by_alias=True)


class TenantBrandConfig(CamelModel):
    creator_display_name: str = Field(alias="creatorDisplayName")
    brand_name: str = Field(alias="brandName")
    app_name: str = Field(alias="appName")
    tagline: str
    welcome_title: str = Field(alias="welcomeTitle")
    welcome_subtitle: str = Field(alias="welcomeSubtitle")
    hero_title: str = Field(alias="heroTitle")
    hero_subtitle: str = Field(alias="heroSubtitle")
    avatar_url: str | None = Field(default=None, alias="avatarUrl")
    cover_url: str | None = Field(default=None, alias="coverUrl")


class TenantDesignConfig(CamelModel):
    active_design_id: str = Field(alias="activeDesignId")
    allow_preview_override: bool = Field(alias="allowPreviewOverride")
    active_copy_preset_id: str | None = Field(default=None, alias="activeCopyPresetId")
    active_layout_preset_id: str | None = Field(default=None, alias="activeLayoutPresetId")


class TenantProductConfig(CamelModel):
    product_type: ProductType = Field(alias="productType")
    enabled: bool
    sort_order: int = Field(alias="sortOrder")
    display_title: str = Field(alias="displayTitle")
    short_title: str | None = Field(default=None, alias="shortTitle")
    short_description: str = Field(alias="shortDescription")
    full_description: str = Field(alias="fullDescription")
    price_amount: float = Field(alias="priceAmount")
    price_label: str = Field(alias="priceLabel")
    currency: TenantCurrency
    card_cta_label: str = Field(alias="cardCtaLabel")
    detail_cta_label: str = Field(alias="detailCtaLabel")
    confirmation_cta_label: str | None = Field(default=None, alias="confirmationCtaLabel")
    badge: str | None = None
    includes: list[str]
    how_it_works: str = Field(alias="howItWorks")


class TenantSupportConfig(CamelModel):
    support_contact: str = Field(alias="supportContact")
    telegram_bot_username: str | None = Field(default=None, alias="telegramBotUsername")
    privacy_url: str | None = Field(default=None, alias="privacyUrl")
    terms_url: str | None = Field(default=None, alias="termsUrl")
    refund_policy_url: str | None = Field(default=None, alias="refundPolicyUrl")


class TenantPaymentMethodConfig(CamelModel):
    id: str
    title: str
    description: str


class TenantPaymentConfig(CamelModel):
    currency: TenantCurrency
    payments_enabled: bool = Field(alias="paymentsEnabled")
    provider_status: PaymentProviderStatus = Field(alias="providerStatus")
    provider_note: str = Field(alias="providerNote")
    top_up_preset_amounts: list[int] = Field(alias="topUpPresetAmounts")
    methods: list[TenantPaymentMethodConfig]


class TenantRuntimeConfig(CamelModel):
    tenant_id: str = Field(alias="tenantId")
    brand: TenantBrandConfig
    design: TenantDesignConfig
    products: list[TenantProductConfig]
    support: TenantSupportConfig
    payments: TenantPaymentConfig
    copy_overrides: dict[str, Any] | None = Field(default=None, alias="copyOverrides")
    updated_at: str = Field(alias="updatedAt")


class TenantMetadata(CamelModel):
    id: str
    slug: str
    status: TenantStatus
    created_at: str = Field(alias="createdAt")
    updated_at: str = Field(alias="updatedAt")
    published_at: str | None = Field(alias="publishedAt")


class CreatorTenantResponse(CamelModel):
    tenant: TenantMetadata


class TenantDraftResponse(CamelModel):
    tenant_id: str = Field(alias="tenantId")
    slug: str
    status: Literal["draft"] = "draft"
    config: TenantRuntimeConfig
    updated_at: str = Field(alias="updatedAt")


class UpdateTenantDraftRequest(CamelModel):
    config: TenantRuntimeConfig


class PublishTenantResponse(CamelModel):
    tenant_id: str = Field(alias="tenantId")
    slug: str
    status: Literal["published"] = "published"
    config: TenantRuntimeConfig
    published_at: str = Field(alias="publishedAt")


class PublicTenantRuntimeResponse(CamelModel):
    tenant_id: str = Field(alias="tenantId")
    slug: str
    config: TenantRuntimeConfig
    published_at: str = Field(alias="publishedAt")
