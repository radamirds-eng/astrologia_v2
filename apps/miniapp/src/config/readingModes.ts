import type { ReadingMode, ReadingModeId } from "./types";

export const defaultReadingModeId: ReadingModeId = "free";

export const readingModes: ReadingMode[] = [
  {
    id: "free",
    titleRu: "Бесплатный разбор",
    shortTitleRu: "Бесплатный разбор",
    descriptionRu: "Базовый анализ вашей натальной карты для знакомства с сервисом.",
    emotionalPromiseRu: "Вы получите короткий понятный разбор без лишней сложности.",
    focus: "general",
    requiredBirthFields: ["name", "birthDate", "birthTime", "birthPlace"],
    optionalBirthFields: [],
    resultDepth: "free",
    accessLevel: "free",
    futureBackendKey: "free",
    primaryCtaRu: "Получить бесплатный разбор",
    emptyStateRu: "Можно начать с бесплатного разбора.",
    resultTitleTemplateRu: "Бесплатный разбор для {name}"
  },
  {
    id: "low_ticket_personal_growth",
    titleRu: "Личность и потенциал",
    shortTitleRu: "Личность и потенциал",
    descriptionRu: "Анализ личности, сильных сторон, потенциала и направлений роста.",
    emotionalPromiseRu: "Поможет лучше понять сильные стороны и внутренние опоры.",
    focus: "personality",
    requiredBirthFields: ["name", "birthDate", "birthTime", "birthPlace"],
    optionalBirthFields: [],
    resultDepth: "extended",
    accessLevel: "preview",
    futureBackendKey: "low_ticket_personal_growth",
    primaryCtaRu: "Выбрать разбор",
    emptyStateRu: "Здесь можно открыть разбор личности и потенциала.",
    resultTitleTemplateRu: "Личность и потенциал: {name}"
  },
  {
    id: "low_ticket_money",
    titleRu: "Деньги и карьера",
    shortTitleRu: "Деньги и карьера",
    descriptionRu: "Анализ финансового потенциала и карьерных возможностей.",
    emotionalPromiseRu: "Подсветит, где деньги легче приходят через ясную специализацию.",
    focus: "money",
    requiredBirthFields: ["name", "birthDate", "birthTime", "birthPlace"],
    optionalBirthFields: [],
    resultDepth: "extended",
    accessLevel: "preview",
    futureBackendKey: "low_ticket_money",
    primaryCtaRu: "Выбрать разбор",
    emptyStateRu: "Можно открыть разбор про деньги и карьеру.",
    resultTitleTemplateRu: "Деньги и карьера: {name}"
  },
  {
    id: "low_ticket_relationships",
    titleRu: "Отношения",
    shortTitleRu: "Отношения",
    descriptionRu: "Личные сценарии в отношениях, эмоциональные паттерны, ожидания от партнёра и рекомендации.",
    emotionalPromiseRu: "Поможет увидеть личные сценарии в близости и честном контакте.",
    focus: "relationships",
    requiredBirthFields: ["name", "birthDate", "birthTime", "birthPlace"],
    optionalBirthFields: [],
    resultDepth: "extended",
    accessLevel: "preview",
    futureBackendKey: "low_ticket_relationships",
    primaryCtaRu: "Выбрать разбор",
    emptyStateRu: "Можно открыть разбор про отношения.",
    resultTitleTemplateRu: "Отношения: {name}"
  },
  {
    id: "main_product",
    titleRu: "Полный персональный разбор",
    shortTitleRu: "Полный персональный разбор",
    descriptionRu: "Натальная карта, личность, деньги, отношения, рекомендации.",
    emotionalPromiseRu: "Собирает полную картину по ключевым сферам жизни в одном документе.",
    focus: "general",
    requiredBirthFields: ["name", "birthDate", "birthTime", "birthPlace"],
    optionalBirthFields: [],
    resultDepth: "extended",
    accessLevel: "full",
    futureBackendKey: "main_product",
    primaryCtaRu: "Купить разбор",
    emptyStateRu: "Добавьте данные, чтобы получить полный персональный разбор.",
    resultTitleTemplateRu: "Полный персональный разбор: {name}"
  }
];

export function getReadingMode(modeId?: ReadingModeId | string | null) {
  return readingModes.find((mode) => mode.id === modeId) ?? readingModes[0];
}
