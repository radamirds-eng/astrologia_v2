import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { parseDateRange } from "@/config/dateRanges";
import { OverviewDashboard } from "@/features/tenant/components/OverviewDashboard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function HomePage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);

  return (
    <CreatorPanelShell dateRange={period} requiredPermission="view_overview">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Обзор"
          description="Сводка по настройке Mini App и демо-метрики Creator Panel."
          badges={[
            { label: "Frontend demo", tone: "muted" },
            { label: "Backend не подключён", tone: "warning" },
            { label: "Данные демонстрационные", tone: "muted" }
          ]}
        />
        <OverviewDashboard />
      </div>
    </CreatorPanelShell>
  );
}
