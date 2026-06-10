import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { DataTable } from "@/components/DataTable";
import { MetricCard } from "@/components/MetricCard";
import { SectionCard } from "@/components/SectionCard";
import { parseDateRange } from "@/config/dateRanges";
import {
  analyticsFunnelSteps,
  analyticsHeadlineMetrics,
  analyticsProductPerformance,
  analyticsTrafficSources
} from "@/features/tenant/mockPanelData";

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
          description="Демо-дашборд конверсии и продуктовой эффективности."
          badges={[
            { label: "Frontend demo", tone: "muted" },
            { label: "Backend не подключён", tone: "warning" },
            { label: "Данные демонстрационные", tone: "muted" }
          ]}
        />

        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Это демо-аналитика. Реальные события и backend-хранилище будут подключены позже.
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {analyticsHeadlineMetrics.map((metric) => (
            <MetricCard key={metric.label} label={metric.label} value={metric.value} helper={metric.helper} />
          ))}
        </div>

        <SectionCard title="Воронка конверсии" description="Демо-данные без привязки к реальным событиям.">
          <DataTable
            columns={["Шаг", "Количество", "От предыдущего", "От первого"]}
            rows={analyticsFunnelSteps}
            renderRow={(step) => (
              <tr key={step.step}>
                <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{step.label}</td>
                <td className="px-4 py-3 text-slate-700">{step.count}</td>
                <td className="px-4 py-3 text-slate-700">{step.previousStepConversionRate.toFixed(1)}%</td>
                <td className="px-4 py-3 text-slate-700">{step.totalConversionRate.toFixed(1)}%</td>
              </tr>
            )}
          />
        </SectionCard>

        <SectionCard title="Эффективность продуктов">
          <DataTable
            columns={["Продукт", "Просмотры", "Старты", "Конверсии", "Выручка"]}
            rows={analyticsProductPerformance}
            renderRow={(row) => (
              <tr key={row.product}>
                <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{row.product}</td>
                <td className="px-4 py-3 text-slate-700">{row.views}</td>
                <td className="px-4 py-3 text-slate-700">{row.starts}</td>
                <td className="px-4 py-3 text-slate-700">{row.conversions}</td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-700">{row.revenue}</td>
              </tr>
            )}
          />
        </SectionCard>

        <SectionCard title="Источники трафика">
          <DataTable
            columns={["Источник", "Визиты", "Доля"]}
            rows={analyticsTrafficSources}
            renderRow={(row) => (
              <tr key={row.source}>
                <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{row.source}</td>
                <td className="px-4 py-3 text-slate-700">{row.visits}</td>
                <td className="px-4 py-3 text-slate-700">{row.share}</td>
              </tr>
            )}
          />
        </SectionCard>
      </div>
    </CreatorPanelShell>
  );
}
