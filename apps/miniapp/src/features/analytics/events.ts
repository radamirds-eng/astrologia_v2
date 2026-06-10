import type { AnalyticsEventName } from "@astro/api-contracts";

export const P0_ANALYTICS_EVENTS = [
  "app_open",
  "product_view",
  "form_start",
  "form_submit",
  "report_generated"
] as const satisfies readonly AnalyticsEventName[];

export type P0AnalyticsEventName = (typeof P0_ANALYTICS_EVENTS)[number];
