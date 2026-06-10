import { getApiBaseUrl } from "./config";
import { createMiniAppApiError, parseApiError } from "./errors";

export async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${getApiBaseUrl()}${path}`;
  let response: Response;

  try {
    response = await fetch(url, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...init?.headers
      }
    });
  } catch {
    throw createMiniAppApiError("API_UNAVAILABLE");
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw createMiniAppApiError(response.ok ? "INVALID_RESPONSE" : "API_ERROR");
  }

  if (!response.ok) {
    throw createMiniAppApiError("API_ERROR", parseApiError(body));
  }

  return body as T;
}
