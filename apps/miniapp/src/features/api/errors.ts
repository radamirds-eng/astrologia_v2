import type { ApiError } from "@astro/api-contracts";

export type MiniAppApiErrorCode =
  | "API_UNAVAILABLE"
  | "API_ERROR"
  | "INVALID_RESPONSE"
  | "GENERATION_FAILED";

const USER_MESSAGES: Record<MiniAppApiErrorCode, string> = {
  API_UNAVAILABLE: "Сервис временно недоступен. Попробуйте позже.",
  API_ERROR: "Не удалось подготовить разбор. Проверьте подключение и попробуйте снова.",
  INVALID_RESPONSE: "Не удалось подготовить разбор. Проверьте подключение и попробуйте снова.",
  GENERATION_FAILED: "Не удалось подготовить разбор. Проверьте подключение и попробуйте снова."
};

export class MiniAppApiError extends Error {
  readonly code: MiniAppApiErrorCode;
  readonly userMessage: string;
  readonly apiError?: ApiError;

  constructor(code: MiniAppApiErrorCode, apiError?: ApiError, userMessage?: string) {
    super(userMessage ?? USER_MESSAGES[code]);
    this.name = "MiniAppApiError";
    this.code = code;
    this.userMessage = userMessage ?? USER_MESSAGES[code];
    this.apiError = apiError;
  }
}

export function createMiniAppApiError(
  code: MiniAppApiErrorCode,
  apiError?: ApiError,
  userMessage?: string
): MiniAppApiError {
  return new MiniAppApiError(code, apiError, userMessage);
}

export function parseApiError(body: unknown): ApiError | undefined {
  if (!body || typeof body !== "object") {
    return undefined;
  }

  const record = body as Record<string, unknown>;
  if (record.status !== "error" || typeof record.message !== "string") {
    return undefined;
  }

  const errorCode =
    typeof record.error_code === "string"
      ? record.error_code
      : typeof record.code === "string"
        ? record.code
        : "API_ERROR";

  return {
    status: "error",
    error_code: errorCode,
    message: record.message,
    ...(typeof record.code === "string" ? { code: record.code } : {})
  };
}

export function isMiniAppApiError(error: unknown): error is MiniAppApiError {
  return error instanceof MiniAppApiError;
}
