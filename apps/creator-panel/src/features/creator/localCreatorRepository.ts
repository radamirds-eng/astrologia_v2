import { audienceUsers, creatorProfile, latestActivity, metricSummary, readingModeMetrics } from "@/config/demoData";
import type { DateRangeKey } from "@/config/types";
import { ok } from "@/features/result";
import type { CreatorRepository } from "./creatorRepository";

const rangeScale: Record<DateRangeKey, number> = {
  today: 0.18,
  "7d": 1,
  "30d": 3.7,
  "90d": 9.4
};

const scaleNumber = (value: number, period: DateRangeKey) => Math.max(0, Math.round(value * rangeScale[period]));

export const localCreatorRepository: CreatorRepository = {
  async getProfile() {
    return ok(creatorProfile);
  },
  async getMetricSummary(period = "7d") {
    return ok({
      ...metricSummary,
      period,
      miniAppOpens: scaleNumber(metricSummary.miniAppOpens, period),
      readingStarts: scaleNumber(metricSummary.readingStarts, period),
      readingSubmissions: scaleNumber(metricSummary.readingSubmissions, period),
      readingReady: scaleNumber(metricSummary.readingReady, period),
      savedReadings: scaleNumber(metricSummary.savedReadings, period),
      fullReadingClicks: scaleNumber(metricSummary.fullReadingClicks, period),
      paymentStarts: scaleNumber(metricSummary.paymentStarts, period),
      paidOrders: scaleNumber(metricSummary.paidOrders, period),
      grossRevenue: scaleNumber(metricSummary.grossRevenue, period),
      creatorBalance: scaleNumber(metricSummary.creatorBalance, period)
    });
  },
  async getAudienceUsers(query) {
    const text = query?.query?.trim().toLowerCase();
    return ok(
      audienceUsers.filter((user) => {
        const sourceMatches = !query?.source || query.source === "all" || user.source === query.source;
        const statusMatches = !query?.status || query.status === "all" || user.status === query.status;
        const textMatches =
          !text ||
          user.displayName?.toLowerCase().includes(text) ||
          user.telegramUsername?.toLowerCase().includes(text) ||
          user.id.toLowerCase().includes(text);
        return sourceMatches && statusMatches && textMatches;
      })
    );
  },
  async getReadingModeMetrics(period = "7d") {
    return ok(
      readingModeMetrics.map((mode) => ({
        ...mode,
        starts: scaleNumber(mode.starts, period),
        submissions: scaleNumber(mode.submissions, period),
        ready: scaleNumber(mode.ready, period),
        saved: scaleNumber(mode.saved, period),
        fullClicks: scaleNumber(mode.fullClicks, period),
        paidOrders: scaleNumber(mode.paidOrders, period)
      }))
    );
  },
  async getLatestActivity() {
    return ok(latestActivity);
  }
};
