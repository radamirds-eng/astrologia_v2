import type {
  CreatorFinanceSummaryResponse,
  CreatorFinanceTransactionsResponse,
  CreatorPayoutRequestsResponse,
} from "@astro/api-contracts";
import { fetchJson } from "./client";

export async function fetchCreatorFinanceSummary(): Promise<CreatorFinanceSummaryResponse> {
  return fetchJson<CreatorFinanceSummaryResponse>("/api/creator/finance/summary");
}

export async function fetchCreatorFinanceTransactions(
  limit = 50
): Promise<CreatorFinanceTransactionsResponse> {
  return fetchJson<CreatorFinanceTransactionsResponse>(
    `/api/creator/finance/transactions?limit=${limit}`
  );
}

export async function fetchCreatorPayoutRequests(): Promise<CreatorPayoutRequestsResponse> {
  return fetchJson<CreatorPayoutRequestsResponse>("/api/creator/finance/payout-requests");
}
