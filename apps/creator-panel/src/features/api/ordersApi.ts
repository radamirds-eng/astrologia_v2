import type { CreatorOrderPeriod, CreatorOrderRecord, CreatorOrdersListResponse } from "@astro/api-contracts";
import { fetchJson } from "./client";

export type FetchCreatorOrdersParams = {
  period: CreatorOrderPeriod;
  limit?: number;
  productType?: string;
  status?: string;
};

export async function fetchCreatorOrders(
  params: FetchCreatorOrdersParams
): Promise<CreatorOrdersListResponse> {
  const search = new URLSearchParams({
    period: params.period,
    limit: String(params.limit ?? 50)
  });

  if (params.productType) {
    search.set("productType", params.productType);
  }

  if (params.status) {
    search.set("status", params.status);
  }

  return fetchJson<CreatorOrdersListResponse>(`/api/creator/orders?${search.toString()}`);
}

export async function fetchCreatorOrder(orderId: string): Promise<{ order: CreatorOrderRecord }> {
  return fetchJson<{ order: CreatorOrderRecord }>(`/api/creator/orders/${orderId}`);
}
