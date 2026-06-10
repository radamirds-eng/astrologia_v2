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
          description="Пилотный центр управления: готовность приложения, прогресс настройки, быстрые переходы в конструктор и демо-метрики."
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
