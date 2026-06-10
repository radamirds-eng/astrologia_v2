import { appEnv } from "@/config/env";
import { apiGet } from "@/lib/apiClient";
import type { CreatorFinanceSummaryDto, PaymentRecordDto, PayoutRecordDto } from "@/features/api/contracts";
import { mapCreatorFinanceSummaryDto, mapPaymentRecordDto, mapPayoutRecordDto } from "@/features/api/mappers";
import { fromApiError } from "@/features/result";
import type { FinanceRepository } from "./financeRepository";

export const apiFinanceRepository: FinanceRepository = {
  async getFinanceSummary(period = "7d") {
    const result = await apiGet<CreatorFinanceSummaryDto>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/v1/creator/finance/summary",
      query: { period }
    });
    return result.ok ? { ok: true, data: mapCreatorFinanceSummaryDto(result.data) } : fromApiError(result.error);
  },
  async getPaymentRecords(query) {
    const result = await apiGet<PaymentRecordDto[]>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/v1/creator/finance/payments",
      query: {
        period: query?.period,
        status: query?.status === "all" ? undefined : query?.status,
        cursor: query?.cursor,
        limit: query?.limit
      }
    });
    return result.ok ? { ok: true, data: result.data.map(mapPaymentRecordDto) } : fromApiError(result.error);
  },
  async getPayoutRecords(query) {
    const result = await apiGet<PayoutRecordDto[]>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/v1/creator/finance/payouts",
      query: {
        period: query?.period,
        status: query?.status === "all" ? undefined : query?.status,
        cursor: query?.cursor,
        limit: query?.limit
      }
    });
    return result.ok ? { ok: true, data: result.data.map(mapPayoutRecordDto) } : fromApiError(result.error);
  }
};
