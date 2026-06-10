import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { DemoBackendBanner } from "@/components/DemoBackendBanner";
import { mockPageBadges } from "@/config/demoPageLabels";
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
    <CreatorPanelShell dateRange={period} requiredPermission="view_dashboard">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Обзор"
          description="Пилотный центр управления: готовность приложения, прогресс настройки, быстрые переходы в конструктор и демо-метрики."
          badges={[...mockPageBadges]}
        />
        <DemoBackendBanner>
          Это демо-обзор. Метрики и воронка — демонстрационные данные; реальная аналитика будет подключена позже.
        </DemoBackendBanner>
        <OverviewDashboard />
      </div>
    </CreatorPanelShell>
  );
}
