"use client";

import { useEffect, useState } from "react";
import type { DateRangeKey } from "@/config/types";
import { loadFinanceSnapshot } from "@/features/finance/financeSnapshotService";
import type { FinanceMockSnapshot } from "../../mockFinanceData";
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
  const [snapshot, setSnapshot] = useState<FinanceMockSnapshot | null>(null);
  const [dataSource, setDataSource] = useState<"demo" | "api" | "api-fallback">("demo");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isEmpty, setIsEmpty] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);
    setErrorMessage(null);

    void loadFinanceSnapshot(period)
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

  if (isLoading || !snapshot) {
    return (
      <div className="space-y-6">
        <FinanceDateRangeTabs period={period} periodLabel="Загрузка…" />
        <p className="text-sm text-slate-600">Загружаем финансы…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <FinanceDateRangeTabs period={period} periodLabel={snapshot.periodLabel} />
      {errorMessage ? <p className="text-sm text-amber-700">{errorMessage}</p> : null}
      {isEmpty && dataSource === "api" ? (
        <p className="text-sm text-slate-600">
          Нет финансовых операций. Завершите manual payment для заказа.
        </p>
      ) : null}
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
      <FinanceBackendNote dataSource={dataSource} />
    </div>
  );
}
