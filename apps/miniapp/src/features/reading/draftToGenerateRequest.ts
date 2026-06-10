import type { Gender, GenerateRequest, Language, QuestionnaireAnswer } from "@astro/api-contracts";
import type { ReportFormDraft } from "@/features/miniapp/types";
import { createMiniAppApiError } from "@/features/api/errors";

/** Temporary MVP fallback when birth time is unknown or empty. */
export const UNKNOWN_BIRTH_TIME_FALLBACK = "12:00";

const QUESTIONNAIRE_QUESTIONS = {
  energyLevel: "Оцените ваш уровень энергии в данный момент",
  focusArea: "Основная сфера фокуса сейчас",
  changeReadiness: "Насколько вы готовы к изменениям?"
} as const;

function mapGender(gender: string): Gender {
  if (gender === "Мужской") {
    return "male";
  }
  if (gender === "Женский") {
    return "female";
  }
  return "not_specified";
}

function mapLanguage(language: string): Language {
  if (language === "English") {
    return "en";
  }
  return "ru";
}

export function convertBirthDateToApiFormat(value: string): string {
  const trimmed = value.trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed;
  }

  const match = trimmed.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (!match) {
    throw createMiniAppApiError(
      "GENERATION_FAILED",
      undefined,
      "Укажите дату рождения в формате ДД.ММ.ГГГГ."
    );
  }

  const [, day, month, year] = match;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

export function normalizeBirthTime(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return UNKNOWN_BIRTH_TIME_FALLBACK;
  }

  const match = trimmed.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) {
    throw createMiniAppApiError(
      "GENERATION_FAILED",
      undefined,
      "Укажите время рождения в формате ЧЧ:ММ."
    );
  }

  return `${match[1].padStart(2, "0")}:${match[2]}`;
}

function mapQuestionnaireAnswers(draft: ReportFormDraft): QuestionnaireAnswer[] {
  const answers = draft.questionnaire_answers;
  return [
    { question: QUESTIONNAIRE_QUESTIONS.energyLevel, answer: answers.energyLevel },
    { question: QUESTIONNAIRE_QUESTIONS.focusArea, answer: answers.focusArea },
    { question: QUESTIONNAIRE_QUESTIONS.changeReadiness, answer: answers.changeReadiness }
  ];
}

function validateMainProductDraft(draft: ReportFormDraft): void {
  if (draft.product_type !== "main_product") {
    return;
  }

  if (!draft.personal_request.trim()) {
    throw createMiniAppApiError(
      "GENERATION_FAILED",
      undefined,
      "Для полного разбора укажите личный запрос или вопрос к астрологу."
    );
  }
}

export function draftToGenerateRequest(draft: ReportFormDraft): GenerateRequest {
  validateMainProductDraft(draft);

  const personalRequest = draft.personal_request.trim();
  const questionnaireAnswers =
    draft.product_type === "main_product" ? mapQuestionnaireAnswers(draft) : [];

  return {
    name: draft.name.trim(),
    birth_date: convertBirthDateToApiFormat(draft.birth_date),
    birth_time: normalizeBirthTime(draft.birth_time),
    birth_city: draft.birth_city.trim(),
    gender: mapGender(draft.gender),
    product_type: draft.product_type,
    language: mapLanguage(draft.language),
    personal_request: draft.product_type === "main_product" ? personalRequest : null,
    questionnaire_answers: questionnaireAnswers
  };
}
