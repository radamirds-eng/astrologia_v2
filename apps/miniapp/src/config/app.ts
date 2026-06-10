import type { ReadingFocus, ReadingModeId } from "./types";
import { getReadingMode } from "./readingModes";

export const appConfig = {
  name: "Луна Астро",
  creator: "Личный астрологический разбор",
  tagline: "Мягкий разбор по дате рождения",
  navItems: [
    { href: "/", label: "Главная" },
    { href: "/reading", label: "Разбор" },
    { href: "/readings", label: "Мои разборы" },
    { href: "/style", label: "Стиль" },
    { href: "/profile", label: "Профиль" }
  ]
};

export const readingFocusOptions: Array<{ value: ReadingFocus; label: string; hint: string }> = [
  { value: "personality", label: "Личность", hint: "что в тебе сейчас звучит сильнее всего" },
  { value: "money", label: "Деньги", hint: "как мягче двигаться в делах и выборе" },
  { value: "relationships", label: "Отношения", hint: "что важно в близости и общении" },
  { value: "general", label: "Общее", hint: "общая картина на ближайший период" }
];

export function getReadingFocusLabel(focus: ReadingFocus) {
  return readingFocusOptions.find((option) => option.value === focus)?.label ?? "Общее";
}

export function getReadingModeLabel(modeId: ReadingModeId) {
  return getReadingMode(modeId).shortTitleRu;
}
