import type { CreatorFinanceSummary, DateRangeKey, PaymentRecord, PaymentStatus, PayoutRecord, PayoutStatus } from "@/config/types";
import type { DataResult } from "@/features/result";

export type FinanceRepository = {
  getFinanceSummary(period?: DateRangeKey): Promise<DataResult<CreatorFinanceSummary>>;
  getPaymentRecords(query?: { period?: DateRangeKey; status?: PaymentStatus | "all"; cursor?: string; limit?: number }): Promise<DataResult<PaymentRecord[]>>;
  getPayoutRecords(query?: { period?: DateRangeKey; status?: PayoutStatus | "all"; cursor?: string; limit?: number }): Promise<DataResult<PayoutRecord[]>>;
};
