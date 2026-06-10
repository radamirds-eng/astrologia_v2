import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { parseDateRange } from "@/config/dateRanges";
import { FinanceDashboard } from "@/features/tenant/components/finance/FinanceDashboard";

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
          description="Демо-финансы по выручке, комиссии платформы, балансу и будущим выплатам."
          badges={[
            { label: "Frontend demo", tone: "muted" },
            { label: "Backend не подключён", tone: "warning" },
            { label: "Данные демонстрационные", tone: "muted" }
          ]}
        />

        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Это демо-финансы. Реальные платежи, баланс и выплаты будут подключены позже.
        </div>

        <FinanceDashboard period={period} />
      </div>
    </CreatorPanelShell>
  );
}
