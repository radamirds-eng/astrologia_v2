"use client";

import { useMemo, useState } from "react";
import type { DateRangeKey } from "@/config/types";
import { getOrdersMockSnapshot } from "../../mockOrdersData";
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
  const snapshot = getOrdersMockSnapshot(period);
  const [productFilter, setProductFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [generationFilter, setGenerationFilter] = useState("all");

  const filteredOrders = useMemo(() => {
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
  }, [snapshot.orders, productFilter, paymentFilter, generationFilter]);

  return (
    <div className="space-y-6">
      <OrdersDateRangeTabs period={period} periodLabel={snapshot.periodLabel} />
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
      <OrdersTable orders={filteredOrders} />
      <OrdersExportPlaceholder />
      <OrdersBackendNote />
    </div>
  );
}
