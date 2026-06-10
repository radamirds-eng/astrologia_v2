import type { ReadingMode, ReadingModeId } from "./types";

export const defaultReadingModeId: ReadingModeId = "free-start";

export const readingModes: ReadingMode[] = [
  {
    id: "free-start",
    titleRu: "Бесплатный разбор",
    shortTitleRu: "Бесплатный разбор",
    descriptionRu: "Базовый анализ вашей натальной карты для знакомства с сервисом.",
    emotionalPromiseRu: "Вы получите короткий понятный разбор без лишней сложности.",
    focus: "general",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: false,
    resultDepth: "free",
    accessLevel: "free",
    futureBackendKey: "free",
    primaryCtaRu: "Получить бесплатный разбор",
    emptyStateRu: "Можно начать с бесплатного разбора.",
    resultTitleTemplateRu: "Бесплатный разбор для {name}"
  },
  {
    id: "personality-code",
    titleRu: "Личность и потенциал",
    shortTitleRu: "Личность и потенциал",
    descriptionRu: "Глубокий анализ потенциала, кармических задач и предназначения.",
    emotionalPromiseRu: "Поможет лучше понять сильные стороны и внутренние опоры.",
    focus: "personality",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: false,
    resultDepth: "extended",
    accessLevel: "preview",
    futureBackendKey: "low_ticket_personal_growth",
    primaryCtaRu: "Выбрать разбор",
    emptyStateRu: "Здесь можно открыть разбор личности и потенциала.",
    resultTitleTemplateRu: "Личность и потенциал: {name}"
  },
  {
    id: "money-code",
    titleRu: "Деньги и карьера",
    shortTitleRu: "Деньги и карьера",
    descriptionRu: "Анализ финансового потенциала и карьерных возможностей.",
    emotionalPromiseRu: "Подсветит, где деньги легче приходят через ясную специализацию.",
    focus: "money",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: false,
    resultDepth: "extended",
    accessLevel: "preview",
    futureBackendKey: "low_ticket_money",
    primaryCtaRu: "Выбрать разбор",
    emptyStateRu: "Можно открыть разбор про деньги и карьеру.",
    resultTitleTemplateRu: "Деньги и карьера: {name}"
  },
  {
    id: "relationships-code",
    titleRu: "Отношения",
    shortTitleRu: "Отношения",
    descriptionRu: "Личные сценарии в отношениях, эмоциональные паттерны, ожидания от партнёра и рекомендации.",
    emotionalPromiseRu: "Поможет увидеть личные сценарии в близости и честном контакте.",
    focus: "relationships",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: false,
    resultDepth: "extended",
    accessLevel: "preview",
    futureBackendKey: "low_ticket_relationships",
    primaryCtaRu: "Выбрать разбор",
    emptyStateRu: "Можно открыть разбор про отношения.",
    resultTitleTemplateRu: "Отношения: {name}"
  },
  {
    id: "compatibility-lite",
    titleRu: "Полный персональный разбор",
    shortTitleRu: "Полный персональный разбор",
    descriptionRu: "Натальная карта, личность, деньги, отношения, рекомендации.",
    emotionalPromiseRu: "Собирает полную картину по ключевым сферам жизни в одном документе.",
    focus: "general",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: false,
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
