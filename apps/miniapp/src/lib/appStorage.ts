"use client";

import type { BirthData, ReadingRequest, ReadingResult } from "@/config/types";
import { localProfileRepository } from "@/features/profile/localProfileRepository";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { defaultMiniAppDesignId } from "@/features/miniapp/designs/registry";
import { readJson, writeJson } from "./storage";

const designKey = "astro-reading.design";

export function getSelectedDesignId() {
  return readJson<string>(designKey, defaultMiniAppDesignId);
}

export function setSelectedDesignId(designId: string) {
  writeJson(designKey, designId);
  localProfileRepository.updateProfile({ selectedDesignId: designId });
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
