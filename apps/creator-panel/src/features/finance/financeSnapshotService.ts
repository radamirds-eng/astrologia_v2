import type { DateRangeKey } from "@/config/types";
import { isApiDataSource } from "@/config/env";
import {
  getFinanceMockSnapshot,
  type FinanceMockSnapshot,
} from "@/features/tenant/mockFinanceData";
import {
  buildEmptyApiFinanceSnapshot,
  mapBackendFinanceSnapshot,
} from "./mapBackendFinanceSnapshot";

export type FinanceSnapshotLoadResult = {
  snapshot: FinanceMockSnapshot;
  source: "demo" | "api" | "api-fallback";
  errorMessage?: string;
  isEmpty?: boolean;
};

export async function loadFinanceSnapshot(period: DateRangeKey): Promise<FinanceSnapshotLoadResult> {
  if (!isApiDataSource()) {
    return {
      snapshot: getFinanceMockSnapshot(period),
      source: "demo",
    };
  }

  try {
    const snapshot = await mapBackendFinanceSnapshot(period);
    const isEmpty =
      snapshot.transactions.length === 0 &&
      snapshot.summaryCards.every((card) => card.value === "0 ₽" || card.value === "0" || card.value === "—");

    return {
      snapshot: isEmpty ? buildEmptyApiFinanceSnapshot(period) : snapshot,
      source: "api",
      isEmpty,
    };
  } catch (error) {
    console.error("[creator-finance]", error);
    return {
      snapshot: getFinanceMockSnapshot(period),
      source: "api-fallback",
      errorMessage: "Не удалось загрузить финансы с backend. Показаны демо-данные.",
    };
  }
}
