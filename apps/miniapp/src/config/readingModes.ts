import { products } from "@/features/miniapp/content";
import type { ProductType } from "@/features/miniapp/types";
import type { ReadingFocus, ReadingMode, ReadingModeId } from "./types";

export const defaultReadingModeId: ReadingModeId = "free";

function resolveFocus(productId: ProductType): ReadingFocus {
  if (productId === "low_ticket_personal_growth") return "personality";
  if (productId === "low_ticket_money") return "money";
  if (productId === "low_ticket_relationships") return "relationships";
  return "general";
}

export const readingModes: ReadingMode[] = products.map((product) => ({
  id: product.id,
  titleRu: product.title,
  shortTitleRu: product.title,
  descriptionRu: product.detailDescription,
  emotionalPromiseRu: product.summary,
  focus: resolveFocus(product.id),
  requiredBirthFields: ["name", "birthDate", "birthTime", "birthPlace"],
  optionalBirthFields: [],
  resultDepth: product.id === "free" ? "free" : "extended",
  accessLevel: product.id === "main_product" ? "full" : product.id === "free" ? "free" : "preview",
  futureBackendKey: product.id,
  primaryCtaRu: product.detailCtaLabel,
  emptyStateRu: `Можно открыть продукт «${product.title}».`,
  resultTitleTemplateRu: `${product.title}: {name}`
}));

export function getReadingMode(modeId?: ReadingModeId | string | null) {
  return readingModes.find((mode) => mode.id === modeId) ?? readingModes[0];
}
