import type { TenantRuntimeConfig } from "@astro/api-contracts";

export type SetupValidationStatus = "done" | "recommended" | "backend_later";

export type SetupValidationItem = {
  id: string;
  label: string;
  status: SetupValidationStatus;
  detail?: string;
};

export function buildSetupValidation(config: TenantRuntimeConfig): SetupValidationItem[] {
  const hasBrandName = Boolean(config.brand.brandName.trim()) && Boolean(config.brand.appName.trim());
  const hasDesign = Boolean(config.design.activeDesignId.trim());
  const enabledProductsCount = config.products.filter((product) => product.enabled).length;
  const hasEnoughProducts = enabledProductsCount >= 3;
  const hasSupportContact = Boolean(config.support.supportContact.trim());
  const hasLegalLinks = Boolean(config.support.privacyUrl?.trim()) && Boolean(config.support.termsUrl?.trim());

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
