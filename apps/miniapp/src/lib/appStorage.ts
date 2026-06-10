"use client";

import { defaultThemeId } from "@/config/themes";
import type { BirthData, ReadingRequest, ReadingResult } from "@/config/types";
import { localProfileRepository } from "@/features/profile/localProfileRepository";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { readJson, writeJson } from "./storage";

const themeKey = "astro-reading.theme";

export function getSelectedThemeId() {
  return readJson<string>(themeKey, defaultThemeId);
}

export function setSelectedThemeId(themeId: string) {
  writeJson(themeKey, themeId);
  localProfileRepository.updateProfile({ selectedThemeId: themeId });
}

export function getProfile() {
  return localProfileRepository.getProfile();
}

export function saveBirthData(birthData: BirthData) {
  return localProfileRepository.saveBirthData(birthData);
}

export function getCurrentRequest() {
  return localReadingRepository.getCurrentRequest();
}

export function setCurrentRequest(request: ReadingRequest) {
  localReadingRepository.submitReadingRequest(request);
}

export function getCurrentResult() {
  return localReadingRepository.getCurrentResult();
}

export function setCurrentResult(result: ReadingResult) {
  localReadingRepository.setCurrentResult(result);
}

export function getSavedReadings() {
  return localReadingRepository.listSavedReadings();
}

export function saveReading(result: ReadingResult) {
  return localReadingRepository.saveReading(result);
}
