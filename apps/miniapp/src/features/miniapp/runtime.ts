import {
  DEFAULT_TENANT_RUNTIME_CONFIG,
  TENANT_PREVIEW_QUERY_PARAM,
  decodeTenantPreviewConfig,
  resolveTenantRuntimeConfig,
  type ProductType,
  type TenantRuntimeConfig
} from "@astro/api-contracts";
import { defaultMiniAppDesignId, getMiniAppDesign } from "./designs/registry";
import type { MiniAppDesignLayout } from "./designs/types";
import { canonicalCopy, canonicalProductContent, profilePreset, resolveCopy, buildSeedReport, loadingSteps, defaultDraft, transactionSeed } from "./content";
import type { MiniAppProduct, MiniAppReport, MiniAppSupportLinks } from "./types";

const designPreviewStorageKey = "astroguide-miniapp.design-preview";
const designPreviewQueryKey = "miniappDesign";
const tenantPreviewStorageKey = "astroguide-miniapp.tenant-preview";

let cachedTenantRuntimeConfig: TenantRuntimeConfig = DEFAULT_TENANT_RUNTIME_CONFIG;

export function hasActiveTenantPreview(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const params = new URLSearchParams(window.location.search);
  const queryPayload = params.get(TENANT_PREVIEW_QUERY_PARAM);
  if (queryPayload && decodeTenantPreviewConfig(queryPayload)) {
    return true;
  }

  const storedPayload = window.localStorage.getItem(tenantPreviewStorageKey);
  return !!decodeTenantPreviewConfig(storedPayload);
}

export function setTenantRuntimeConfig(config: TenantRuntimeConfig) {
  cachedTenantRuntimeConfig = config;
}

function readTenantPreviewFromBrowser(): TenantRuntimeConfig {
  if (typeof window === "undefined") {
    return DEFAULT_TENANT_RUNTIME_CONFIG;
  }

  const params = new URLSearchParams(window.location.search);
  const queryPayload = params.get(TENANT_PREVIEW_QUERY_PARAM);
  if (queryPayload) {
    const decoded = decodeTenantPreviewConfig(queryPayload);
    if (decoded) {
      window.localStorage.setItem(tenantPreviewStorageKey, queryPayload);
      return decoded;
    }
  }

  const storedPayload = window.localStorage.getItem(tenantPreviewStorageKey);
  return resolveTenantRuntimeConfig(null, storedPayload);
}

export function hydrateTenantPreviewFromUrl() {
  cachedTenantRuntimeConfig = readTenantPreviewFromBrowser();
}

function getResolvedTenantRuntimeConfig() {
  if (typeof window === "undefined") {
    return DEFAULT_TENANT_RUNTIME_CONFIG;
  }

  return cachedTenantRuntimeConfig;
}

export function getTenantRuntimeConfig() {
  return getResolvedTenantRuntimeConfig();
}

export function getBrandName() {
  return getResolvedTenantRuntimeConfig().brand.brandName;
}

export function getBrandContent() {
  return getResolvedTenantRuntimeConfig().brand;
}

export function getDesignPreviewId() {
  if (typeof window === "undefined") {
    return null;
  }

  const params = new URLSearchParams(window.location.search);
  const queryValue = params.get(designPreviewQueryKey);
  if (queryValue) {
    return queryValue;
  }

  return window.localStorage.getItem(designPreviewStorageKey);
}

export function setDesignPreviewId(designId: string | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (!designId) {
    window.localStorage.removeItem(designPreviewStorageKey);
    return;
  }

  window.localStorage.setItem(designPreviewStorageKey, designId);
}

export function getConfiguredDesignId() {
  return getResolvedTenantRuntimeConfig().design.activeDesignId;
}

export function getResolvedDesignId() {
  const tenantRuntimeConfig = getResolvedTenantRuntimeConfig();
  const configured = getConfiguredDesignId();
  const preview = tenantRuntimeConfig.design.allowPreviewOverride ? getDesignPreviewId() : null;
  const requested = preview ?? configured ?? defaultMiniAppDesignId;
  return getMiniAppDesign(requested).id;
}

export function getMiniAppCopy() {
  const tenantRuntimeConfig = getResolvedTenantRuntimeConfig();
  const design = getMiniAppDesign(getResolvedDesignId());
  return resolveCopy(canonicalCopy, design.copy, tenantRuntimeConfig.copyOverrides);
}

const DEFAULT_MINI_APP_LAYOUT: MiniAppDesignLayout = {
  homeVariant: "classic",
  catalogVariant: "cards",
  productDetailVariant: "classic",
  resultVariant: "cards",
  profileVariant: "classic"
};

export function getMiniAppLayout(): MiniAppDesignLayout {
  const design = getMiniAppDesign(getResolvedDesignId());
  return { ...DEFAULT_MINI_APP_LAYOUT, ...design.layout };
}

export type { MiniAppDesignLayout };

export function getSupportLinks(): MiniAppSupportLinks {
  const support = getResolvedTenantRuntimeConfig().support;

  return {
    languageLabel: "Язык",
    languageValue: profilePreset.language,
    supportLabel: "Поддержка",
    supportValue: support.supportContact,
    privacyLabel: "Политика конфиденциальности",
    privacyUrl: support.privacyUrl ?? "#",
    termsLabel: "Пользовательское соглашение",
    termsUrl: support.termsUrl ?? "#",
    refundPolicyLabel: "Политика возврата",
    refundPolicyUrl: support.refundPolicyUrl
  };
}

export function getProducts(): MiniAppProduct[] {
  const tenantRuntimeConfig = getResolvedTenantRuntimeConfig();

  return [...tenantRuntimeConfig.products]
    .filter((product) => product.enabled)
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((product) => {
      const canonical = canonicalProductContent[product.productType];
      const isFree = product.priceAmount === 0;

      return {
        id: product.productType,
        title: product.displayTitle,
        priceLabel: product.priceLabel,
        amountRub: product.priceAmount,
        currency: product.currency,
        isFree,
        summary: product.shortDescription,
        detailDescription: product.fullDescription,
        durationLabel: canonical.durationLabel,
        pagesLabel: canonical.pagesLabel,
        includes: product.includes,
        recommendation: product.howItWorks || canonical.recommendation,
        badge: product.badge,
        cardCtaLabel: product.cardCtaLabel,
        detailCtaLabel: product.detailCtaLabel,
        confirmationCtaLabel:
          product.confirmationCtaLabel ?? (isFree ? "Сгенерировать разбор" : "Оплатить и сгенерировать"),
        resultSections: canonical.resultSections
      };
    });
}

export function getProductById(productId: ProductType) {
  return getProducts().find((product) => product.id === productId) ?? getProducts()[0];
}

export function getBalancePresets() {
  return getResolvedTenantRuntimeConfig().payments.topUpPresetAmounts;
}

export function getPaymentMethods() {
  return getResolvedTenantRuntimeConfig().payments.methods;
}

export function getProviderNote() {
  return getResolvedTenantRuntimeConfig().payments.providerNote;
}

export function getPaymentsEnabled() {
  return getResolvedTenantRuntimeConfig().payments.paymentsEnabled;
}

export function getConfirmationCtaLabel(product: MiniAppProduct) {
  if (getPaymentsEnabled() || product.isFree) {
    return product.confirmationCtaLabel;
  }
  return "Получить разбор";
}

export function getLoadingSteps() {
  return loadingSteps;
}

export function getProfilePreset() {
  return profilePreset;
}

export function getDefaultDraft() {
  return defaultDraft;
}

export function getTransactionSeed() {
  return transactionSeed;
}

export function getReportSeed(): MiniAppReport[] {
  return [
    buildSeedReport(getProductById("low_ticket_personal_growth"), "report-1", "03 Окт 2023", {
      name: "Алексей",
      birthDate: "15.08.1990",
      birthTime: "14:30",
      birthCity: "Москва, Россия"
    }),
    buildSeedReport(getProductById("free"), "report-2", "02 Окт 2023", {
      name: "Алексей",
      birthDate: "15.08.1990",
      birthTime: "14:30",
      birthCity: "Москва, Россия"
    }),
    buildSeedReport(getProductById("low_ticket_money"), "report-3", "01 Окт 2023", {
      name: "Алексей",
      birthDate: "15.08.1990",
      birthTime: "14:30",
      birthCity: "Москва, Россия"
    }),
    buildSeedReport(getProductById("low_ticket_relationships"), "report-4", "28 Сен 2023", {
      name: "Алексей",
      birthDate: "15.08.1990",
      birthTime: "14:30",
      birthCity: "Москва, Россия"
    }),
    buildSeedReport(getProductById("main_product"), "report-5", "25 Сен 2023", {
      name: "Алексей",
      birthDate: "15.08.1990",
      birthTime: "14:30",
      birthCity: "Москва, Россия"
    })
  ];
}
