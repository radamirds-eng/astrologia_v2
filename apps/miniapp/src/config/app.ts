import type { ReadingFocus, ReadingModeId } from "./types";
import { getReadingMode } from "./readingModes";

export const appConfig = {
  name: "Ваш астролог",
  creator: "Астрологический мини app",
  tagline: "Структурный wireframe разборов",
  navItems: [
    { href: "/", label: "Главная" },
    { href: "/reports", label: "Разборы" },
    { href: "/my-reports", label: "Мои отчёты" },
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
