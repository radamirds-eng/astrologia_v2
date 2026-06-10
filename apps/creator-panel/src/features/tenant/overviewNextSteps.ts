import type { TenantRuntimeConfig } from "@astro/api-contracts";
import { buildSetupValidation } from "./setupValidation";

export type OverviewActionPriority = "high" | "medium" | "low" | "demo";

export type OverviewAction = {
  id: string;
  title: string;
  description: string;
  priority: OverviewActionPriority;
  href: string;
};

const PRIORITY_ORDER: Record<OverviewActionPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
  demo: 3
};

function enabledProductsHaveValidPrices(config: TenantRuntimeConfig) {
  return config.products
    .filter((product) => product.enabled)
    .every((product) => (product.productType === "free" ? product.priceAmount === 0 : product.priceAmount > 0));
}

function enabledProductsHaveCta(config: TenantRuntimeConfig) {
  return config.products
    .filter((product) => product.enabled)
    .every((product) => Boolean(product.cardCtaLabel.trim()));
}

export function buildOverviewNextSteps(config: TenantRuntimeConfig): OverviewAction[] {
  const actions: OverviewAction[] = [];
  const validation = buildSetupValidation(config);
  const validationById = Object.fromEntries(validation.map((item) => [item.id, item]));

  const hasBrand = validationById.brand?.status === "done";
  const hasDesign = validationById.design?.status === "done";
  const isWireframe = config.design.activeDesignId === "wireframe";
  const enabledCount = config.products.filter((product) => product.enabled).length;
  const mainProductEnabled = config.products.some(
    (product) => product.productType === "main_product" && product.enabled
  );
  const pricesValid = enabledProductsHaveValidPrices(config);
  const ctaValid = enabledProductsHaveCta(config);
  const hasTexts = validationById.texts_reviewed?.status === "done";
  const hasSupport = validationById.support?.status === "done";
  const hasLegal = validationById.legal?.status === "done";

  if (!hasBrand) {
    actions.push({
      id: "brand",
      title: "Настроить бренд",
      description: "Заполните название бренда и приложения для витрины Mini App.",
      priority: "high",
      href: "/settings#brand"
    });
  }

  if (!hasDesign || isWireframe) {
    actions.push({
      id: "design",
      title: "Выбрать дизайн",
      description: isWireframe
        ? "Wireframe — технический режим. Для пилотного показа выберите один из 5 визуальных дизайнов."
        : "Выберите визуальный стиль Mini App в конструкторе.",
      priority: "high",
      href: "/settings#design"
    });
  }

  if (enabledCount < 3) {
    actions.push({
      id: "products",
      title: "Настроить продукты",
      description: `Рекомендуется включить минимум 3 продукта. Сейчас активно: ${enabledCount}.`,
      priority: "high",
      href: "/settings#products"
    });
  }

  if (!mainProductEnabled) {
    actions.push({
      id: "main_product",
      title: "Включить полный разбор",
      description: "Основной продукт (main_product) рекомендуется показывать в Mini App.",
      priority: "high",
      href: "/settings#products"
    });
  }

  if (!pricesValid || !ctaValid) {
    actions.push({
      id: "product_quality",
      title: "Проверить цены и CTA",
      description: "У активных продуктов должны быть корректные цены и CTA на карточке.",
      priority: "high",
      href: "/settings#products"
    });
  }

  if (!hasTexts) {
    actions.push({
      id: "texts",
      title: "Проверить тексты",
      description: "Проверьте тексты Mini App или оставьте пустые поля для дефолтов дизайна.",
      priority: "medium",
      href: "/settings#copy"
    });
  }

  if (!hasSupport || !hasLegal) {
    actions.push({
      id: "support_legal",
      title: "Добавить support и legal",
      description: "Укажите контакт поддержки и ссылки на privacy/terms для пользователей.",
      priority: "medium",
      href: "/settings#support"
    });
  }

  actions.push({
    id: "preview",
    title: "Открыть превью",
    description: "Проверьте Mini App с текущим локальным черновиком через tenantPreview.",
    priority: "demo",
    href: "/preview"
  });

  const uniqueActions = actions.filter(
    (action, index, list) => list.findIndex((entry) => entry.id === action.id) === index
  );

  return uniqueActions
    .sort((left, right) => PRIORITY_ORDER[left.priority] - PRIORITY_ORDER[right.priority])
    .slice(0, 6);
}
