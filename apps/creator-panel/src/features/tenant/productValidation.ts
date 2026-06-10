import type { TenantProductConfig } from "@astro/api-contracts";

export type ProductValidationStatus = "done" | "recommended" | "price_check" | "hidden";

export type ProductValidationHint = {
  id: string;
  label: string;
  status: ProductValidationStatus;
};

export function buildProductValidation(product: TenantProductConfig): ProductValidationHint[] {
  if (!product.enabled) {
    return [{ id: "hidden", label: "Скрыт в Mini App", status: "hidden" }];
  }

  const hints: ProductValidationHint[] = [];

  if (!product.displayTitle.trim()) {
    hints.push({ id: "title", label: "Заполните название продукта", status: "recommended" });
  }

  if (!product.cardCtaLabel.trim()) {
    hints.push({ id: "cta", label: "Укажите CTA на карточке", status: "recommended" });
  }

  if (product.productType === "free" && product.priceAmount > 0) {
    hints.push({ id: "free_price", label: "Бесплатный продукт: цена должна быть 0", status: "price_check" });
  }

  if (product.productType !== "free" && product.priceAmount <= 0) {
    hints.push({ id: "paid_price", label: "Платный продукт: укажите цену > 0", status: "price_check" });
  }

  if (!product.shortDescription.trim() && !product.fullDescription.trim()) {
    hints.push({ id: "description", label: "Добавьте описание", status: "recommended" });
  }

  if (product.includes.length < 2) {
    hints.push({ id: "includes", label: "Добавьте минимум 2 пункта в «Что входит»", status: "recommended" });
  }

  if (hints.length === 0) {
    hints.push({ id: "ready", label: "Готово к превью", status: "done" });
  }

  return hints;
}

export function buildProductsGlobalValidation(products: TenantProductConfig[]): ProductValidationHint[] {
  const enabledCount = products.filter((product) => product.enabled).length;
  const mainProductEnabled = products.some((product) => product.productType === "main_product" && product.enabled);
  const hints: ProductValidationHint[] = [];

  if (enabledCount < 3) {
    hints.push({
      id: "enabled_count",
      label: `Рекомендуется включить минимум 3 продукта (сейчас: ${enabledCount})`,
      status: "recommended"
    });
  }

  if (!mainProductEnabled) {
    hints.push({
      id: "main_product",
      label: "Основной продукт (main_product) рекомендуется включить",
      status: "recommended"
    });
  }

  return hints;
}
