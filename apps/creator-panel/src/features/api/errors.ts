import type { ApiError } from "@astro/api-contracts";

export type CreatorTenantApiErrorCode =
  | "API_UNAVAILABLE"
  | "API_ERROR"
  | "INVALID_RESPONSE"
  | "SAVE_FAILED"
  | "PUBLISH_FAILED"
  | "LOAD_FAILED";

const USER_MESSAGES: Record<CreatorTenantApiErrorCode, string> = {
  API_UNAVAILABLE: "Сервис временно недоступен. Попробуйте позже.",
  API_ERROR: "Не удалось выполнить операцию. Проверьте подключение и попробуйте снова.",
  INVALID_RESPONSE: "Не удалось выполнить операцию. Проверьте подключение и попробуйте снова.",
  SAVE_FAILED: "Не удалось сохранить черновик. Попробуйте позже.",
  PUBLISH_FAILED: "Не удалось опубликовать приложение. Проверьте настройки и попробуйте снова.",
  LOAD_FAILED: "Не удалось загрузить настройки приложения. Попробуйте позже."
};

export class CreatorTenantApiError extends Error {
  readonly code: CreatorTenantApiErrorCode;
  readonly userMessage: string;
  readonly apiError?: ApiError;

  constructor(code: CreatorTenantApiErrorCode, apiError?: ApiError, userMessage?: string) {
    super(userMessage ?? USER_MESSAGES[code]);
    this.name = "CreatorTenantApiError";
    this.code = code;
    this.userMessage = userMessage ?? USER_MESSAGES[code];
    this.apiError = apiError;
  }
}

export function createCreatorTenantApiError(
  code: CreatorTenantApiErrorCode,
  apiError?: ApiError,
  userMessage?: string
): CreatorTenantApiError {
  return new CreatorTenantApiError(code, apiError, userMessage);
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

export function isCreatorTenantApiError(error: unknown): error is CreatorTenantApiError {
  return error instanceof CreatorTenantApiError;
}

export function getPublishErrorMessage(error: unknown): string {
  if (isCreatorTenantApiError(error)) {
    return error.userMessage;
  }

  return USER_MESSAGES.PUBLISH_FAILED;
}
