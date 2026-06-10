import type { ProductType } from "./generation";
import {
  DEFAULT_TENANT_RUNTIME_CONFIG,
  type TenantBrandConfig,
  type TenantDesignConfig,
  type TenantPaymentConfig,
  type TenantProductConfig,
  type TenantRuntimeConfig,
  type TenantSupportConfig
} from "./tenantRuntime";

export const TENANT_PREVIEW_QUERY_PARAM = "tenantPreview";

const productTypes: ProductType[] = [
  "free",
  "low_ticket_personal_growth",
  "low_ticket_money",
  "low_ticket_relationships",
  "main_product"
];

const currencies = new Set(["RUB", "EUR", "USD"]);
const providerStatuses = new Set(["not_configured", "pending", "active"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

function isProductType(value: unknown): value is ProductType {
  return isString(value) && productTypes.includes(value as ProductType);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}

function isNumberArray(value: unknown): value is number[] {
  return Array.isArray(value) && value.every(isNumber);
}

function isTenantProductConfig(value: unknown): value is TenantProductConfig {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isProductType(value.productType) &&
    isBoolean(value.enabled) &&
    isNumber(value.sortOrder) &&
    isString(value.displayTitle) &&
    isString(value.shortDescription) &&
    isString(value.fullDescription) &&
    isNumber(value.priceAmount) &&
    isString(value.priceLabel) &&
    currencies.has(String(value.currency)) &&
    isString(value.cardCtaLabel) &&
    isString(value.detailCtaLabel) &&
    isStringArray(value.includes) &&
    isString(value.howItWorks)
  );
}

function isTenantBrandConfig(value: unknown): value is TenantBrandConfig {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isString(value.creatorDisplayName) &&
    isString(value.brandName) &&
    isString(value.appName) &&
    isString(value.tagline) &&
    isString(value.welcomeTitle) &&
    isString(value.welcomeSubtitle) &&
    isString(value.heroTitle) &&
    isString(value.heroSubtitle)
  );
}

function isTenantDesignConfig(value: unknown): value is TenantDesignConfig {
  if (!isRecord(value)) {
    return false;
  }

  return isString(value.activeDesignId) && isBoolean(value.allowPreviewOverride);
}

function isTenantSupportConfig(value: unknown): value is TenantSupportConfig {
  if (!isRecord(value)) {
    return false;
  }

  return isString(value.supportContact);
}

function isTenantPaymentConfig(value: unknown): value is TenantPaymentConfig {
  if (!isRecord(value)) {
    return false;
  }

  if (
    !currencies.has(String(value.currency)) ||
    !isBoolean(value.paymentsEnabled) ||
    !providerStatuses.has(String(value.providerStatus)) ||
    !isString(value.providerNote) ||
    !isNumberArray(value.topUpPresetAmounts) ||
    !Array.isArray(value.methods)
  ) {
    return false;
  }

  return value.methods.every((method) => {
    if (!isRecord(method)) {
      return false;
    }

    return isString(method.id) && isString(method.title) && isString(method.description);
  });
}

export function isTenantRuntimeConfig(value: unknown): value is TenantRuntimeConfig {
  if (!isRecord(value)) {
    return false;
  }

  if (
    !isString(value.tenantId) ||
    !isString(value.updatedAt) ||
    !isTenantBrandConfig(value.brand) ||
    !isTenantDesignConfig(value.design) ||
    !isTenantSupportConfig(value.support) ||
    !isTenantPaymentConfig(value.payments) ||
    !Array.isArray(value.products) ||
    value.products.length === 0
  ) {
    return false;
  }

  return value.products.every(isTenantProductConfig);
}

function bytesToBase64(bytes: Uint8Array) {
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
}

function base64ToBytes(base64: string) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

function toBase64Url(value: string) {
  return bytesToBase64(new TextEncoder().encode(value)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  return new TextDecoder().decode(base64ToBytes(padded));
}

export function encodeTenantPreviewConfig(config: TenantRuntimeConfig) {
  return toBase64Url(JSON.stringify(config));
}

export function decodeTenantPreviewConfig(payload: string | null | undefined): TenantRuntimeConfig | null {
  if (!payload) {
    return null;
  }

  try {
    const decoded = fromBase64Url(payload);
    const parsed: unknown = JSON.parse(decoded);
    return isTenantRuntimeConfig(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function resolveTenantRuntimeConfig(
  previewPayload?: string | null,
  storedPayload?: string | null
): TenantRuntimeConfig {
  const fromPreview = decodeTenantPreviewConfig(previewPayload);
  if (fromPreview) {
    return fromPreview;
  }

  const fromStorage = decodeTenantPreviewConfig(storedPayload);
  if (fromStorage) {
    return fromStorage;
  }

  return DEFAULT_TENANT_RUNTIME_CONFIG;
}
