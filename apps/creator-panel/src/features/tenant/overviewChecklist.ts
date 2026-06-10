import type { TenantRuntimeConfig } from "@astro/api-contracts";

export type ChecklistItem = {
  id: string;
  label: string;
  done: boolean;
};

export function buildSetupChecklist(config: TenantRuntimeConfig): ChecklistItem[] {
  const hasBrand =
    Boolean(config.brand.appName.trim()) &&
    Boolean(config.brand.brandName.trim()) &&
    Boolean(config.brand.creatorDisplayName.trim());
  const hasDesign = Boolean(config.design.activeDesignId.trim());
  const hasProducts = config.products.some((product) => product.enabled);
  const hasTexts = Boolean(
    config.copyOverrides &&
      Object.values(config.copyOverrides).some((section) =>
        section && typeof section === "object"
          ? Object.values(section).some((value) => typeof value === "string" && value.trim().length > 0)
          : false
      )
  );
  const hasSupport =
    Boolean(config.support.supportContact.trim()) ||
    Boolean(config.support.privacyUrl?.trim()) ||
    Boolean(config.support.termsUrl?.trim());
  const previewReady = hasBrand && hasDesign;

  return [
    { id: "brand", label: "Бренд настроен", done: hasBrand },
    { id: "design", label: "Дизайн выбран", done: hasDesign },
    { id: "products", label: "Продукты настроены", done: hasProducts },
    { id: "texts", label: "Тексты проверены", done: hasTexts },
    { id: "support", label: "Поддержка и legal добавлены", done: hasSupport },
    { id: "preview", label: "Превью проверено", done: previewReady },
    { id: "backend", label: "Backend save ожидает подключения", done: false }
  ];
}
