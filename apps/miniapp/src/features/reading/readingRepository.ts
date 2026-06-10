import type { BirthData, CompatibilityBirthData, ContactMethod, ReadingMode, ReadingModeId, ReadingRequest, ReadingResult, ReadingSource, TelegramUserShell } from "@/config/types";

export type CreateDraftRequestInput = {
  modeId: ReadingModeId;
  source: ReadingSource;
  birthData: BirthData;
  compatibilityData?: CompatibilityBirthData;
  contactMethod?: ContactMethod;
  telegram?: TelegramUserShell;
};

export type ReadingRepository = {
  listReadingModes(): ReadingMode[];
  getReadingMode(modeId: ReadingModeId): ReadingMode;
  createDraftRequest(input: CreateDraftRequestInput): ReadingRequest;
  submitReadingRequest(request: ReadingRequest): ReadingRequest;
  markReadingProcessing(requestId: string): ReadingRequest | null;
  completeReadingRequest(requestId: string): ReadingRequest | null;
  getCurrentRequest(): ReadingRequest | null;
  getCurrentResult(): ReadingResult | null;
  getReadingResult(readingId: string): ReadingResult | null;
  generateLocalResult(request: ReadingRequest): ReadingResult;
  saveReading(result: ReadingResult): ReadingResult;
  listSavedReadings(): ReadingResult[];
  setCurrentResult(result: ReadingResult): void;
};
