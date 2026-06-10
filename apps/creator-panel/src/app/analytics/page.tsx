import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { DemoBackendBanner } from "@/components/DemoBackendBanner";
import { mockPageBadges } from "@/config/demoPageLabels";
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
          badges={[...mockPageBadges]}
        />

        <DemoBackendBanner>
          Это демо-аналитика. Реальные события, фильтры и backend-хранилище будут подключены позже.
        </DemoBackendBanner>

        <AnalyticsDashboard period={period} />
      </div>
    </CreatorPanelShell>
  );
}
