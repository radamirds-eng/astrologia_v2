import type { ApiClientError } from "@/lib/apiClient";

export type DataErrorType = ApiClientError["type"];

export type DataError = {
  type: DataErrorType;
  message: string;
  status?: number;
};

export type DataResult<T> = { ok: true; data: T } | { ok: false; error: DataError };

export const ok = <T>(data: T): DataResult<T> => ({ ok: true, data });
export const fail = <T = never>(error: DataError): DataResult<T> => ({ ok: false, error });

export function fromApiError<T>(error: ApiClientError): DataResult<T> {
  return fail({
    type: error.type,
    message: error.message,
    status: error.status
  });
}
