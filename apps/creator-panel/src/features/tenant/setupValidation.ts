import type { TenantRuntimeConfig } from "@astro/api-contracts";

export type SetupValidationStatus = "done" | "recommended" | "backend_later";

export type SetupValidationItem = {
  id: string;
  label: string;
  status: SetupValidationStatus;
  detail?: string;
};

function hasTextOverrides(config: TenantRuntimeConfig) {
  if (!config.copyOverrides) {
    return false;
  }

  return Object.values(config.copyOverrides).some((section) =>
    section && typeof section === "object"
      ? Object.values(section).some((value) => typeof value === "string" && value.trim().length > 0)
      : false
  );
}

function enabledProductsHaveValidPrices(config: TenantRuntimeConfig) {
  return config.products
    .filter((product) => product.enabled)
    .every((product) => {
      if (product.productType === "free") {
        return product.priceAmount === 0;
      }

      return product.priceAmount > 0;
    });
}

function enabledProductsHaveCta(config: TenantRuntimeConfig) {
  return config.products
    .filter((product) => product.enabled)
    .every((product) => Boolean(product.cardCtaLabel.trim()));
}

export function buildSetupValidation(config: TenantRuntimeConfig): SetupValidationItem[] {
  const hasBrandName = Boolean(config.brand.brandName.trim()) && Boolean(config.brand.appName.trim());
  const hasDesign = Boolean(config.design.activeDesignId.trim());
  const enabledProducts = config.products.filter((product) => product.enabled);
  const enabledProductsCount = enabledProducts.length;
  const hasEnoughProducts = enabledProductsCount >= 3;
  const mainProductEnabled = enabledProducts.some((product) => product.productType === "main_product");
  const hasSupportContact = Boolean(config.support.supportContact.trim());
  const hasLegalLinks = Boolean(config.support.privacyUrl?.trim()) && Boolean(config.support.termsUrl?.trim());
  const hasTextsReviewed = hasTextOverrides(config);
  const pricesValid = enabledProductsHaveValidPrices(config);
  const ctaValid = enabledProductsHaveCta(config);

  return [
    {
      id: "brand",
      label: "Название бренда и приложения",
      status: hasBrandName ? "done" : "recommended",
      detail: hasBrandName ? undefined : "Заполните название бренда и приложения"
    },
    {
      id: "design",
      label: "Дизайн выбран",
      status: hasDesign ? "done" : "recommended",
      detail: hasDesign ? undefined : "Выберите визуальный стиль Mini App"
    },
    {
      id: "products",
      label: "Активные продукты (рекомендуется ≥ 3)",
      status: hasEnoughProducts ? "done" : "recommended",
      detail: hasEnoughProducts ? undefined : `Сейчас включено: ${enabledProductsCount}`
    },
    {
      id: "main_product",
      label: "Основной продукт включён",
      status: mainProductEnabled ? "done" : "recommended",
      detail: mainProductEnabled ? undefined : "Включите main_product в разделе продуктов"
    },
    {
      id: "product_cta",
      label: "CTA у всех активных продуктов",
      status: ctaValid ? "done" : "recommended",
      detail: ctaValid ? undefined : "Заполните CTA на карточке для каждого активного продукта"
    },
    {
      id: "product_prices",
      label: "Цены активных продуктов корректны",
      status: pricesValid ? "done" : "recommended",
      detail: pricesValid ? undefined : "Бесплатный = 0, платные > 0"
    },
    {
      id: "texts_reviewed",
      label: "Тексты проверены",
      status: hasTextsReviewed ? "done" : "recommended",
      detail: hasTextsReviewed ? undefined : "Проверьте тексты или оставьте пустые поля для дефолтов"
    },
    {
      id: "support",
      label: "Контакт поддержки",
      status: hasSupportContact ? "done" : "recommended",
      detail: hasSupportContact ? undefined : "Укажите способ связи с пользователями"
    },
    {
      id: "legal",
      label: "Ссылки privacy и terms",
      status: hasLegalLinks ? "done" : "recommended",
      detail: hasLegalLinks ? undefined : "Добавьте ссылки на политику и условия"
    },
    {
      id: "payments",
      label: "Платежи — демо-заглушка",
      status: "backend_later",
      detail: "Реальные платежи будут подключены через backend"
    },
    {
      id: "backend",
      label: "Сохранение на backend",
      status: "backend_later",
      detail: "Backend-сохранение будет подключено позже"
    }
  ];
}
