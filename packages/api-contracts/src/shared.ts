export type ApiEnvelope<T> = {
  ok: boolean;
  data?: T;
  error?: ApiError;
};

export type ApiError = {
  status: "error";
  error_code: string;
  message: string;
  code?: string;
};

export type TenantId = string;
export type CreatorId = string;
export type EndUserId = string;

export type ReadingModeId =
  | "free-start"
  | "personality-code"
  | "money-code"
  | "relationships-code"
  | "compatibility-lite";

export type ReadingStatus =
  | "draft"
  | "submitted"
  | "processing"
  | "ready"
  | "failed";

export type PaymentStatus =
  | "none"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";
