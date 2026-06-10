import { DEFAULT_TENANT_RUNTIME_CONFIG, type ProductType, type TenantRuntimeConfig } from "@astro/api-contracts";
import { defaultMiniAppDesignId, getMiniAppDesign } from "./designs/registry";
import { canonicalCopy, canonicalProductContent, profilePreset, resolveCopy, buildSeedReport, loadingSteps, defaultDraft, transactionSeed } from "./content";
import type { MiniAppProduct, MiniAppReport, MiniAppSupportLinks } from "./types";

const designPreviewStorageKey = "astroguide-miniapp.design-preview";
const designPreviewQueryKey = "miniappDesign";

const tenantRuntimeConfig: TenantRuntimeConfig = DEFAULT_TENANT_RUNTIME_CONFIG;

export function getTenantRuntimeConfig() {
  return tenantRuntimeConfig;
}

export function getBrandName() {
  return tenantRuntimeConfig.brand.visibleName;
}

export function getBrandContent() {
  return tenantRuntimeConfig.brand;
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
  return tenantRuntimeConfig.design.activeDesignId;
}

export function getResolvedDesignId() {
  const configured = getConfiguredDesignId();
  const preview = tenantRuntimeConfig.design.allowPreviewOverride ? getDesignPreviewId() : null;
  const requested = preview ?? configured ?? defaultMiniAppDesignId;
  return getMiniAppDesign(requested).id;
}

export function getMiniAppCopy() {
  const design = getMiniAppDesign(getResolvedDesignId());
  return resolveCopy(canonicalCopy, design.copy, tenantRuntimeConfig.copyOverrides);
}

export function getSupportLinks(): MiniAppSupportLinks {
  return {
    languageLabel: tenantRuntimeConfig.support.languageLabel,
    languageValue: tenantRuntimeConfig.support.languageValue,
    supportLabel: tenantRuntimeConfig.support.supportLabel,
    supportValue: tenantRuntimeConfig.support.supportValue,
    privacyLabel: tenantRuntimeConfig.support.privacyLabel,
    privacyUrl: tenantRuntimeConfig.support.privacyUrl,
    termsLabel: tenantRuntimeConfig.support.termsLabel,
    termsUrl: tenantRuntimeConfig.support.termsUrl
  };
}

export function getProducts(): MiniAppProduct[] {
  return [...tenantRuntimeConfig.products]
    .filter((product) => product.enabled)
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((product) => {
      const canonical = canonicalProductContent[product.productType];
      return {
        id: product.productType,
        title: product.title,
        priceLabel: product.priceLabel,
        amountRub: product.amountRub,
        isFree: product.amountRub === 0,
        summary: product.shortDescription,
        detailDescription: product.fullDescription,
        durationLabel: canonical.durationLabel,
        pagesLabel: canonical.pagesLabel,
        includes: product.includes,
        recommendation: product.howItWorks || canonical.recommendation,
        badge: product.badge,
        cardCtaLabel: product.cardCtaLabel,
        detailCtaLabel: product.detailCtaLabel,
        resultSections: canonical.resultSections
      };
    });
}

export function getProductById(productId: ProductType) {
  return getProducts().find((product) => product.id === productId) ?? getProducts()[0];
}

export function getBalancePresets() {
  return tenantRuntimeConfig.payments.topUpPresetAmounts;
}

export function getPaymentMethods() {
  return tenantRuntimeConfig.payments.methods;
}

export function getProviderNote() {
  return tenantRuntimeConfig.payments.providerNote;
}

export function getLoadingSteps() {
  return loadingSteps;
}

export function getProfilePreset() {
  return {
    ...profilePreset,
    language: tenantRuntimeConfig.support.languageValue
  };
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
