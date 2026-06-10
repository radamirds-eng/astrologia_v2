import type { SetupValidationStatus } from "./setupValidation";

export type OverviewDeepLink = {
  href?: string;
  actionLabel: string;
};

const SETUP_LINK_HREFS: Record<string, string | undefined> = {
  brand: "/settings#brand",
  design: "/settings#design",
  products: "/settings#products",
  main_product: "/settings#products",
  product_cta: "/settings#products",
  product_prices: "/settings#products",
  texts_reviewed: "/settings#copy",
  support: "/settings#support",
  legal: "/settings#support",
  payments: "/settings#payments",
  backend: undefined
};

const RECOMMENDED_ACTION_LABELS: Record<string, string> = {
  brand: "Настроить",
  design: "Выбрать",
  products: "Настроить",
  main_product: "Включить",
  product_cta: "Исправить",
  product_prices: "Исправить",
  texts_reviewed: "Проверить",
  support: "Добавить",
  legal: "Добавить",
  payments: "Открыть",
  backend: "—"
};

export function getOverviewDeepLink(id: string, status: SetupValidationStatus): OverviewDeepLink {
  const href = SETUP_LINK_HREFS[id];

  if (status === "done") {
    return { href, actionLabel: href ? "Открыть" : "—" };
  }

  if (status === "backend_later") {
    return { href, actionLabel: href ? "Открыть" : "—" };
  }

  return {
    href,
    actionLabel: RECOMMENDED_ACTION_LABELS[id] ?? "Исправить"
  };
}
