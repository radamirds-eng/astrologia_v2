import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { DataTable } from "@/components/DataTable";
import { MetricCard } from "@/components/MetricCard";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { parseDateRange } from "@/config/dateRanges";
import { financeSummary, financeTransactions } from "@/features/tenant/mockPanelData";

const toneForStatus = (status: string) => {
  if (status === "paid" || status === "processed") return "good" as const;
  if (status === "pending") return "warning" as const;
  return "muted" as const;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function FinancePage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);

  return (
    <CreatorPanelShell dateRange={period} requiredPermission="view_finance">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Финансы"
          description="Демо-обзор выручки, баланса и выплат."
          badges={[
            { label: "Frontend demo", tone: "muted" },
            { label: "Backend не подключён", tone: "warning" },
            { label: "Данные демонстрационные", tone: "muted" }
          ]}
        />

        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Это демо-финансы. Реальные платежи, баланс и выплаты будут подключены позже.
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Демо-выручка" value={financeSummary.totalRevenue} />
          <MetricCard label="Комиссия платформы" value={financeSummary.platformCommission} />
          <MetricCard label="Баланс креатора" value={financeSummary.creatorBalance} />
          <MetricCard label="Ожидает выплаты" value={financeSummary.pendingPayout} helper="Демо" />
        </div>

        <SectionCard title="Статус выплат" description="Placeholder до подключения backend и платёжного провайдера.">
          <div className="flex flex-wrap gap-2">
            <StatusBadge label="Выплата: ожидает (демо)" tone="warning" />
            <StatusBadge label="Провайдер не подключён" tone="warning" />
          </div>
        </SectionCard>

        <SectionCard title="Демо-транзакции">
          <DataTable
            columns={["ID", "Дата", "Описание", "Сумма", "Статус", "Тип"]}
            rows={financeTransactions}
            renderRow={(txn) => (
              <tr key={txn.id}>
                <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{txn.id}</td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-700">{txn.date}</td>
                <td className="px-4 py-3 text-slate-700">{txn.description}</td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-700">{txn.amount}</td>
                <td className="px-4 py-3">
                  <StatusBadge label={txn.status} tone={toneForStatus(txn.status)} />
                </td>
                <td className="px-4 py-3 text-slate-700">{txn.type}</td>
              </tr>
            )}
          />
        </SectionCard>
      </div>
    </CreatorPanelShell>
  );
}
