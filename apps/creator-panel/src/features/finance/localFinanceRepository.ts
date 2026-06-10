import { financeSummary, paymentRecords, payoutRecords } from "@/config/demoData";
import type { DateRangeKey } from "@/config/types";
import { ok } from "@/features/result";
import type { FinanceRepository } from "./financeRepository";

const rangeScale: Record<DateRangeKey, number> = {
  today: 0.18,
  "7d": 1,
  "30d": 3.7,
  "90d": 9.4
};

const scaleNumber = (value: number, period: DateRangeKey) => Math.max(0, Math.round(value * rangeScale[period]));

export const localFinanceRepository: FinanceRepository = {
  async getFinanceSummary(period = "7d") {
    return ok({
      ...financeSummary,
      grossRevenue: scaleNumber(financeSummary.grossRevenue, period),
      platformFee: scaleNumber(financeSummary.platformFee, period),
      creatorShare: scaleNumber(financeSummary.creatorShare, period),
      availableBalance: scaleNumber(financeSummary.availableBalance, period),
      pendingBalance: scaleNumber(financeSummary.pendingBalance, period),
      paidOut: scaleNumber(financeSummary.paidOut, period),
      refunds: scaleNumber(financeSummary.refunds, period)
    });
  },
  async getPaymentRecords(query) {
    return ok(paymentRecords.filter((payment) => !query?.status || query.status === "all" || payment.status === query.status));
  },
  async getPayoutRecords(query) {
    return ok(payoutRecords.filter((payout) => !query?.status || query.status === "all" || payout.status === query.status));
  }
};
