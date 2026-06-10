import type { ReadingMode, ReadingModeId } from "./types";

export const defaultReadingModeId: ReadingModeId = "free-start";

export const readingModes: ReadingMode[] = [
  {
    id: "free-start",
    titleRu: "Первый бесплатный разбор",
    shortTitleRu: "Бесплатный старт",
    descriptionRu: "Мягкое первое чтение, чтобы почувствовать свой главный ритм.",
    emotionalPromiseRu: "Ты получишь ясный личный вывод без давления и лишней сложности.",
    focus: "general",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: false,
    resultDepth: "free",
    accessLevel: "free",
    futureBackendKey: "free_start",
    primaryCtaRu: "Начать бесплатно",
    emptyStateRu: "Можно начать с первого бесплатного разбора.",
    resultTitleTemplateRu: "Первый разбор для {name}"
  },
  {
    id: "personality-code",
    titleRu: "Код личности",
    shortTitleRu: "Личность",
    descriptionRu: "Разбор характера, сильных сторон и внутреннего ритма.",
    emotionalPromiseRu: "Поможет лучше услышать себя и свои естественные опоры.",
    focus: "personality",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: false,
    resultDepth: "extended",
    accessLevel: "preview",
    futureBackendKey: "personality_code",
    primaryCtaRu: "Открыть направление",
    emptyStateRu: "Здесь можно посмотреть, как звучит твоя личность.",
    resultTitleTemplateRu: "Код личности для {name}"
  },
  {
    id: "money-code",
    titleRu: "Код денег",
    shortTitleRu: "Деньги",
    descriptionRu: "Про денежные привычки, решения и баланс сил в делах.",
    emotionalPromiseRu: "Подсветит, где деньги легче приходят через спокойный выбор.",
    focus: "money",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: false,
    resultDepth: "extended",
    accessLevel: "preview",
    futureBackendKey: "money_code",
    primaryCtaRu: "Посмотреть денежный ритм",
    emptyStateRu: "Можно мягко посмотреть тему денег и решений.",
    resultTitleTemplateRu: "Код денег для {name}"
  },
  {
    id: "relationships-code",
    titleRu: "Код отношений",
    shortTitleRu: "Отношения",
    descriptionRu: "Про близость, общение и эмоциональные привычки.",
    emotionalPromiseRu: "Поможет увидеть, где тебе важны бережность и честный контакт.",
    focus: "relationships",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: false,
    resultDepth: "extended",
    accessLevel: "preview",
    futureBackendKey: "relationships_code",
    primaryCtaRu: "Разобрать отношения",
    emptyStateRu: "Можно посмотреть свой ритм в близости и общении.",
    resultTitleTemplateRu: "Код отношений для {name}"
  },
  {
    id: "compatibility-lite",
    titleRu: "Совместимость",
    shortTitleRu: "Совместимость",
    descriptionRu: "Легкий парный разбор между двумя людьми.",
    emotionalPromiseRu: "Покажет общий ритм пары и ближайший бережный шаг.",
    focus: "relationships",
    requiredBirthFields: ["name", "birthDate"],
    optionalBirthFields: ["birthTime", "birthPlace"],
    requiresSecondPerson: true,
    resultDepth: "free",
    accessLevel: "free",
    futureBackendKey: "compatibility_lite",
    primaryCtaRu: "Посмотреть совместимость",
    emptyStateRu: "Добавь данные двух людей, чтобы увидеть общий ритм.",
    resultTitleTemplateRu: "Совместимость: {name}"
  }
];

export function getReadingMode(modeId?: ReadingModeId | string | null) {
  return readingModes.find((mode) => mode.id === modeId) ?? readingModes[0];
}
