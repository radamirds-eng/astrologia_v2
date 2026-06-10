"use client";

import { getReadingMode, readingModes } from "@/config/readingModes";
import type { ReadingModeId, ReadingRequest, ReadingResult } from "@/config/types";
import { localProfileRepository } from "@/features/profile/localProfileRepository";
import { createId, readJson, writeJson } from "@/lib/storage";
import { generateReading } from "./generateReading";
import type { CreateDraftRequestInput, ReadingRepository } from "./readingRepository";

const keys = {
  request: "astro-reading.current-request",
  result: "astro-reading.current-result",
  readings: "astro-reading.saved-readings"
};

function now() {
  return new Date().toISOString();
}

function setCurrentRequest(request: ReadingRequest) {
  writeJson(keys.request, request);
  localProfileRepository.saveBirthData(request.birthData);
  localProfileRepository.updateProfile({
    source: request.source,
    contactMethod: request.contactMethod ?? "none",
    telegram: request.telegram,
    lastRequestId: request.id
  });
}

function updateCurrentRequestStatus(requestId: string, status: ReadingRequest["status"]) {
  const request = localReadingRepository.getCurrentRequest();
  if (!request || request.id !== requestId) {
    return null;
  }

  const updated = { ...request, status, updatedAt: now() };
  setCurrentRequest(updated);
  return updated;
}

export const localReadingRepository: ReadingRepository = {
  listReadingModes() {
    return readingModes;
  },

  getReadingMode(modeId: ReadingModeId) {
    return getReadingMode(modeId);
  },

  createDraftRequest(input: CreateDraftRequestInput) {
    const timestamp = now();
    const mode = getReadingMode(input.modeId);
    const request: ReadingRequest = {
      id: createId("request"),
      modeId: input.modeId,
      focus: mode.focus,
      source: input.source,
      status: "draft",
      birthData: input.birthData,
      compatibilityData: input.compatibilityData,
      contactMethod: input.contactMethod ?? "none",
      telegram: input.telegram,
      createdAt: timestamp,
      updatedAt: timestamp
    };
    setCurrentRequest(request);
    return request;
  },

  submitReadingRequest(request: ReadingRequest) {
    const submitted = { ...request, status: "submitted" as const, updatedAt: now() };
    setCurrentRequest(submitted);
    return submitted;
  },

  markReadingProcessing(requestId: string) {
    return updateCurrentRequestStatus(requestId, "processing");
  },

  completeReadingRequest(requestId: string) {
    return updateCurrentRequestStatus(requestId, "ready");
  },

  getCurrentRequest() {
    return readJson<ReadingRequest | null>(keys.request, null);
  },

  getCurrentResult() {
    return readJson<ReadingResult | null>(keys.result, null);
  },

  getReadingResult(readingId: string) {
    const current = this.getCurrentResult();
    if (current?.id === readingId) {
      return current;
    }
    return this.listSavedReadings().find((reading) => reading.id === readingId) ?? null;
  },

  generateLocalResult(request: ReadingRequest) {
    return generateReading(request, getReadingMode(request.modeId));
  },

  saveReading(result: ReadingResult) {
    const saved = { ...result, status: "ready" as const, saved: true, updatedAt: now() };
    const readings = this.listSavedReadings().filter((reading) => reading.id !== saved.id);
    writeJson(keys.readings, [saved, ...readings]);
    this.setCurrentResult(saved);
    localProfileRepository.updateProfile({ lastReadingId: saved.id });
    return saved;
  },

  listSavedReadings() {
    return readJson<ReadingResult[]>(keys.readings, []);
  },

  setCurrentResult(result: ReadingResult) {
    writeJson(keys.result, result);
  }
};
