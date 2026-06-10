import {
  DEFAULT_TENANT_RUNTIME_CONFIG,
  isTenantRuntimeConfig,
  type TenantRuntimeConfig
} from "@astro/api-contracts";

const tenantConfigDraftStorageKey = "astroguide-creator.tenant-config-draft";

export function hasTenantConfigDraft(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.localStorage.getItem(tenantConfigDraftStorageKey) !== null;
}

export function loadTenantConfigDraft(): TenantRuntimeConfig {
  if (typeof window === "undefined") {
    return DEFAULT_TENANT_RUNTIME_CONFIG;
  }

  const raw = window.localStorage.getItem(tenantConfigDraftStorageKey);
  if (!raw) {
    return DEFAULT_TENANT_RUNTIME_CONFIG;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    return isTenantRuntimeConfig(parsed) ? parsed : DEFAULT_TENANT_RUNTIME_CONFIG;
  } catch {
    return DEFAULT_TENANT_RUNTIME_CONFIG;
  }
}

export function saveTenantConfigDraft(config: TenantRuntimeConfig) {
  window.localStorage.setItem(tenantConfigDraftStorageKey, JSON.stringify(config));
}

export function clearTenantConfigDraft() {
  window.localStorage.removeItem(tenantConfigDraftStorageKey);
}
