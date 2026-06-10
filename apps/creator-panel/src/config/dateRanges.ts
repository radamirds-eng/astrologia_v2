import type { DateRangeKey } from "./types";

export type DateRangeOption = {
  key: DateRangeKey;
  labelRu: string;
  labelShort: string;
  descriptionRu: string;
};

export const dateRanges: DateRangeOption[] = [
  { key: "today", labelRu: "Сегодня", labelShort: "Сегодня", descriptionRu: "Метрики за текущий день" },
  { key: "7d", labelRu: "7 дней", labelShort: "7 дн.", descriptionRu: "Метрики за последние семь дней" },
  { key: "30d", labelRu: "30 дней", labelShort: "30 дн.", descriptionRu: "Метрики за последние тридцать дней" },
  { key: "90d", labelRu: "90 дней", labelShort: "90 дн.", descriptionRu: "Метрики за последние девяносто дней" }
];

export const defaultDateRangeKey: DateRangeKey = "7d";

export function parseDateRange(value: string | string[] | undefined): DateRangeKey {
  const key = Array.isArray(value) ? value[0] : value;
  return dateRanges.some((range) => range.key === key) ? (key as DateRangeKey) : defaultDateRangeKey;
}

export function getDateRangeLabel(key: DateRangeKey) {
  return dateRanges.find((range) => range.key === key)?.labelShort ?? key;
}
