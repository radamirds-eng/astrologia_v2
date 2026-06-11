"use client";

import { useEffect, useMemo, useState } from "react";
import type { DateRangeKey } from "@/config/types";
import { loadOrdersSnapshot } from "@/features/orders/ordersSnapshotService";
import type { OrdersMockSnapshot } from "../../mockOrdersData";
import { OrdersBackendNote } from "./OrdersBackendNote";
import { OrdersDateRangeTabs } from "./OrdersDateRangeTabs";
import { OrdersExportPlaceholder } from "./OrdersExportPlaceholder";
import { OrdersFilters } from "./OrdersFilters";
import { OrdersPipeline } from "./OrdersPipeline";
import { OrdersSummaryCards } from "./OrdersSummaryCards";
import { OrdersTable } from "./OrdersTable";

type OrdersDashboardProps = {
  period: DateRangeKey;
};

export function OrdersDashboard({ period }: OrdersDashboardProps) {
  const [snapshot, setSnapshot] = useState<OrdersMockSnapshot | null>(null);
  const [dataSource, setDataSource] = useState<"demo" | "api" | "api-fallback">("demo");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isEmpty, setIsEmpty] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [productFilter, setProductFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [generationFilter, setGenerationFilter] = useState("all");

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);
    setErrorMessage(null);

    void loadOrdersSnapshot(period)
      .then((result) => {
        if (cancelled) {
          return;
        }

        setSnapshot(result.snapshot);
        setDataSource(result.source);
        setErrorMessage(result.errorMessage ?? null);
        setIsEmpty(result.isEmpty ?? false);
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [period]);

  const filteredOrders = useMemo(() => {
    if (!snapshot) {
      return [];
    }

    return snapshot.orders.filter((order) => {
      if (productFilter !== "all" && order.productTypeId !== productFilter) {
        return false;
      }
      if (paymentFilter !== "all" && order.paymentStatus !== paymentFilter) {
        return false;
      }
      if (generationFilter !== "all" && order.generationStatus !== generationFilter) {
        return false;
      }
      return true;
    });
  }, [snapshot, productFilter, paymentFilter, generationFilter]);

  if (isLoading || !snapshot) {
    return (
      <div className="space-y-6">
        <OrdersDateRangeTabs period={period} periodLabel="Загрузка…" />
        <p className="text-sm text-slate-600">Загружаем заказы…</p>
      </div>
    );
  }

  const emptyMessage =
    dataSource === "api" && isEmpty
      ? "Пока нет заказов. Сгенерируйте первый разбор в Mini App."
      : undefined;

  return (
    <div className="space-y-6">
      <OrdersDateRangeTabs period={period} periodLabel={snapshot.periodLabel} />
      {errorMessage ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {errorMessage}
        </div>
      ) : null}
      <OrdersSummaryCards cards={snapshot.summaryCards} />
      <OrdersPipeline stages={snapshot.pipeline} />
      <OrdersFilters
        productOptions={snapshot.productFilterOptions}
        paymentOptions={snapshot.paymentFilterOptions}
        generationOptions={snapshot.generationFilterOptions}
        productFilter={productFilter}
        paymentFilter={paymentFilter}
        generationFilter={generationFilter}
        onProductFilterChange={setProductFilter}
        onPaymentFilterChange={setPaymentFilter}
        onGenerationFilterChange={setGenerationFilter}
      />
      <OrdersTable orders={filteredOrders} emptyMessage={emptyMessage} />
      <OrdersExportPlaceholder />
      <OrdersBackendNote dataSource={dataSource} />
    </div>
  );
}
