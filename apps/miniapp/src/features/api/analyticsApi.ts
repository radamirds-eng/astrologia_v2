import type { AnalyticsEventPayload, AnalyticsEventsIngestResponse } from "@astro/api-contracts";
import { fetchJson } from "./client";

export async function ingestAnalyticsEvents(
  events: AnalyticsEventPayload[]
): Promise<AnalyticsEventsIngestResponse> {
  return fetchJson<AnalyticsEventsIngestResponse>("/api/analytics/events", {
    method: "POST",
    body: JSON.stringify({ events })
  });
}
