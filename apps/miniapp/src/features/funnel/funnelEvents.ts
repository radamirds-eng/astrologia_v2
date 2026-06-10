"use client";

import type { FunnelEvent, FunnelEventName, ReadingModeId, ReadingSource } from "@/config/types";
import { createId, readJson, writeJson } from "@/lib/storage";

const funnelEventsKey = "astro-reading.funnel-events";

type TrackFunnelEventInput = {
  name: FunnelEventName;
  source: ReadingSource;
  readingModeId?: ReadingModeId;
  readingRequestId?: string;
  readingResultId?: string;
};

export function trackFunnelEvent(input: TrackFunnelEventInput) {
  const event: FunnelEvent = {
    id: createId("event"),
    createdAt: new Date().toISOString(),
    ...input
  };
  const events = readJson<FunnelEvent[]>(funnelEventsKey, []);
  writeJson(funnelEventsKey, [event, ...events].slice(0, 100));
  return event;
}

export function listFunnelEvents() {
  return readJson<FunnelEvent[]>(funnelEventsKey, []);
}
