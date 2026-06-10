import type { AnalyticsEventName } from "@astro/api-contracts";
import { ingestAnalyticsEvents } from "@/features/api/analyticsApi";
import { getAnalyticsSource } from "@/features/api/config";
import { getTenantRuntimeConfig } from "@/features/miniapp/runtime";
import { getAnonymousSessionId } from "./analyticsSession";

type TrackEventInput = {
  eventName: AnalyticsEventName;
  productType?: string;
  payload?: Record<string, unknown>;
};

function getTenantId(): string {
  return getTenantRuntimeConfig().tenantId || "demo-tenant";
}

export function trackEvent(input: TrackEventInput): void {
  if (getAnalyticsSource() !== "api") {
    return;
  }

  const event = {
    eventName: input.eventName,
    tenantId: getTenantId(),
    anonymousSessionId: getAnonymousSessionId(),
    occurredAt: new Date().toISOString(),
    source: "miniapp" as const,
    productType: input.productType,
    payload: input.payload
  };

  void ingestAnalyticsEvents([event]).catch((error: unknown) => {
    console.error("[miniapp-analytics]", error);
  });
}
