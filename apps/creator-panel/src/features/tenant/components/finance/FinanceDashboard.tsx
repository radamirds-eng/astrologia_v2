"use client";

import type { DateRangeKey } from "@/config/types";
import { getFinanceMockSnapshot } from "../../mockFinanceData";
import { FinanceBackendNote } from "./FinanceBackendNote";
import { FinanceBalanceBreakdown } from "./FinanceBalanceBreakdown";
import { FinanceCommissionBlock } from "./FinanceCommissionBlock";
import { FinanceDateRangeTabs } from "./FinanceDateRangeTabs";
import { FinanceExportPlaceholder } from "./FinanceExportPlaceholder";
import { FinancePayoutHistory } from "./FinancePayoutHistory";
import { FinancePayoutStatus } from "./FinancePayoutStatus";
import { FinanceProductRevenue } from "./FinanceProductRevenue";
import { FinanceSummaryCards } from "./FinanceSummaryCards";
import { FinanceTransactions } from "./FinanceTransactions";

type FinanceDashboardProps = {
  period: DateRangeKey;
};

export function FinanceDashboard({ period }: FinanceDashboardProps) {
  const snapshot = getFinanceMockSnapshot(period);

  return (
    <div className="space-y-6">
      <FinanceDateRangeTabs period={period} periodLabel={snapshot.periodLabel} />
      <FinanceSummaryCards cards={snapshot.summaryCards} />
      <div className="grid gap-6 lg:grid-cols-2">
        <FinanceBalanceBreakdown lines={snapshot.balanceBreakdown} />
        <FinanceCommissionBlock commission={snapshot.commission} />
      </div>
      <FinancePayoutStatus payoutStatus={snapshot.payoutStatus} />
      <FinanceTransactions transactions={snapshot.transactions} />
      <FinanceProductRevenue products={snapshot.productRevenue} />
      <FinancePayoutHistory items={snapshot.payoutHistory} />
      <FinanceExportPlaceholder />
      <FinanceBackendNote />
    </div>
  );
}
