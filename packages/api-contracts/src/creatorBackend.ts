/**
 * Backend contract types derived from finished frontend (BACKEND-FE-CONTRACTS-01).
 * Types only — no runtime code. Frontend apps may use separate permission unions until adapter packages align.
 */

export type BackendPriority = "P0" | "P1" | "P2";

export type CreatorPermission =
  | "view_dashboard"
  | "edit_settings"
  | "publish_tenant"
  | "view_analytics"
  | "view_finance"
  | "view_orders"
  | "manage_payouts"
  | "manage_platform_settings"
  | "view_audit_log";

export type CreatorRole = "owner" | "admin" | "editor" | "viewer";

export type CreatorSessionUser = {
  id: string;
  displayName: string;
  email: string;
  role: CreatorRole;
  tenantId: string;
};

export type CreatorSessionResponse = {
  user: CreatorSessionUser;
  permissions: CreatorPermission[];
};

export type CreatorPermissionsResponse = {
  permissions: CreatorPermission[];
};

export type AnalyticsEventName =
  | "app_open"
  | "product_view"
  | "form_start"
  | "form_submit"
  | "report_generated"
  | "payment_started"
  | "payment_completed";

export type AnalyticsEventSource = "miniapp" | "creator-panel" | "backend";

export type AnalyticsEventPayload = {
  eventName: AnalyticsEventName;
  tenantId: string;
  anonymousSessionId: string;
  occurredAt: string;
  source: AnalyticsEventSource;
  productType?: string;
  payload?: Record<string, unknown>;
};

export type AnalyticsEventsIngestRequest = {
  events: AnalyticsEventPayload[];
};
