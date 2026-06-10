export type ApiClientErrorType = "configuration_error" | "network_error" | "http_error" | "parse_error" | "unknown_error";

export type ApiClientError = {
  type: ApiClientErrorType;
  message: string;
  status?: number;
};

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiClientError };

type QueryValue = string | number | boolean | null | undefined;

type ApiClientOptions = {
  baseUrl?: string;
  path: string;
  query?: Record<string, QueryValue>;
  timeoutMs?: number;
  /** Optional extra headers. Real token acquisition is out of scope; future backend auth will provide token/cookie/session strategy. */
  headers?: Record<string, string>;
  /** Optional bearer token. Callers must not read from localStorage or hardcode secrets. */
  authToken?: string;
};

function buildUrl(baseUrl: string, path: string, query?: Record<string, QueryValue>) {
  const normalizedBase = baseUrl.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${normalizedBase}${normalizedPath}`);

  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  return url;
}

export async function apiGet<T>({ baseUrl, path, query, timeoutMs = 8000, headers, authToken }: ApiClientOptions): Promise<ApiResult<T>> {
  if (!baseUrl) {
    return {
      ok: false,
      error: {
        type: "configuration_error",
        message: "NEXT_PUBLIC_API_BASE_URL is required when NEXT_PUBLIC_DATA_SOURCE=api."
      }
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const requestHeaders: Record<string, string> = {
    Accept: "application/json",
    ...headers
  };

  if (authToken) {
    requestHeaders.Authorization = `Bearer ${authToken}`;
  }

  try {
    const response = await fetch(buildUrl(baseUrl, path, query), {
      method: "GET",
      headers: requestHeaders,
      signal: controller.signal,
      cache: "no-store"
    });

    if (!response.ok) {
      return {
        ok: false,
        error: {
          type: "http_error",
          message: `API request failed with status ${response.status}.`,
          status: response.status
        }
      };
    }

    try {
      const data = (await response.json()) as T;
      return { ok: true, data };
    } catch {
      return {
        ok: false,
        error: {
          type: "parse_error",
          message: "API response could not be parsed as JSON."
        }
      };
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        ok: false,
        error: {
          type: "network_error",
          message: "API request timed out."
        }
      };
    }

    return {
      ok: false,
      error: {
        type: error instanceof TypeError ? "network_error" : "unknown_error",
        message: error instanceof Error ? error.message : "Unknown API request error."
      }
    };
  } finally {
    clearTimeout(timeout);
  }
}
