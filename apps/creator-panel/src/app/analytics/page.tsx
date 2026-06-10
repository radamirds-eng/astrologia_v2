import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { parseDateRange } from "@/config/dateRanges";
import { AnalyticsDashboard } from "@/features/tenant/components/analytics/AnalyticsDashboard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function AnalyticsPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);

  return (
    <CreatorPanelShell dateRange={period} requiredPermission="view_analytics">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Аналитика"
          description="Демо-аналитика по воронке Mini App, продуктам и действиям пользователей."
          badges={[
            { label: "Frontend demo", tone: "muted" },
            { label: "Backend не подключён", tone: "warning" },
            { label: "Данные демонстрационные", tone: "muted" }
          ]}
        />

        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Это демо-аналитика. Реальные события, фильтры и backend-хранилище будут подключены позже.
        </div>

        <AnalyticsDashboard period={period} />
      </div>
    </CreatorPanelShell>
  );
}
