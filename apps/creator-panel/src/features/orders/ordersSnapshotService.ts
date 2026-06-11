import type { DateRangeKey } from "@/config/types";
import { isApiDataSource } from "@/config/env";
import { getOrdersMockSnapshot, type OrdersMockSnapshot } from "@/features/tenant/mockOrdersData";
import { mapBackendOrdersSnapshot } from "./mapBackendOrdersSnapshot";

export type OrdersSnapshotLoadResult = {
  snapshot: OrdersMockSnapshot;
  source: "demo" | "api" | "api-fallback";
  errorMessage?: string;
  isEmpty?: boolean;
};

export async function loadOrdersSnapshot(period: DateRangeKey): Promise<OrdersSnapshotLoadResult> {
  if (!isApiDataSource()) {
    return {
      snapshot: getOrdersMockSnapshot(period),
      source: "demo"
    };
  }

  try {
    const snapshot = await mapBackendOrdersSnapshot(period);
    return {
      snapshot,
      source: "api",
      isEmpty: snapshot.orders.length === 0
    };
  } catch (error) {
    console.error("[creator-orders]", error);
    return {
      snapshot: getOrdersMockSnapshot(period),
      source: "api-fallback",
      errorMessage: "Не удалось загрузить заказы с backend. Показаны демо-данные."
    };
  }
}
