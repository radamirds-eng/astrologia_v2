import { DashboardShell } from "@/components/DashboardShell";
import { ErrorBlock } from "@/components/ErrorBlock";
import { MetricCard } from "@/components/MetricCard";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { parseDateRange } from "@/config/dateRanges";
import { appEnv, isApiDataSource } from "@/config/env";
import { creatorRepository, integrationRepository } from "@/features/dataSource";

const formatCurrency = (value: number) => new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 }).format(value);

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function OverviewPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);
  const [profileResult, summaryResult, activityResult, integrationResult] = await Promise.all([
    creatorRepository.getProfile(),
    creatorRepository.getMetricSummary(period),
    creatorRepository.getLatestActivity(period),
    integrationRepository.getIntegrationStatus()
  ]);
  const backendNotConnected = isApiDataSource() && !appEnv.apiBaseUrl;
  const sourceLabel = backendNotConnected ? "Backend not connected" : isApiDataSource() ? "API data" : "Demo data";

  return (
    <DashboardShell dateRange={period} requiredPermission="view_overview">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Overview</h1>
          <p className="mt-1 text-sm text-slate-500">Dashboard summary for the standalone Creator Panel frontend.</p>
          <div className="mt-3">
            <StatusBadge label={sourceLabel} tone={backendNotConnected ? "warning" : isApiDataSource() ? "good" : "muted"} />
          </div>
        </div>

        {summaryResult.ok ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Mini App opens" value={summaryResult.data.miniAppOpens} />
            <MetricCard label="Reading starts" value={summaryResult.data.readingStarts} />
            <MetricCard label="Ready readings" value={summaryResult.data.readingReady} />
            <MetricCard label="Saved readings" value={summaryResult.data.savedReadings} />
            <MetricCard label="Full reading clicks" value={summaryResult.data.fullReadingClicks} />
            <MetricCard label="Gross revenue placeholder" value={formatCurrency(summaryResult.data.grossRevenue)} helper="Display-only value" />
            <MetricCard label="Creator balance placeholder" value={formatCurrency(summaryResult.data.creatorBalance)} helper="Backend will own balance truth" />
            <MetricCard label="Paid orders" value={summaryResult.data.paidOrders} helper={`${summaryResult.data.conversionRate}% summary conversion`} />
          </div>
        ) : (
          <ErrorBlock error={summaryResult.error} />
        )}

        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <SectionCard title="Creator Identity">
            {profileResult.ok ? (
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <div><dt className="text-slate-500">Creator</dt><dd className="font-medium text-ink">{profileResult.data.displayName}</dd></div>
                <div><dt className="text-slate-500">Brand</dt><dd className="font-medium text-ink">{profileResult.data.brandName}</dd></div>
                <div><dt className="text-slate-500">App</dt><dd className="font-medium text-ink">{profileResult.data.appName}</dd></div>
                <div><dt className="text-slate-500">Telegram bot</dt><dd className="font-medium text-ink">{profileResult.data.telegramBotUsername}</dd></div>
              </dl>
            ) : (
              <ErrorBlock error={profileResult.error} />
            )}
          </SectionCard>

          <SectionCard title="Integration Status">
            {integrationResult.ok ? (
              <div className="grid gap-3 text-sm sm:grid-cols-2">
                <StatusBadge label={integrationResult.data.miniAppConfigured ? "Mini App configured" : "Mini App pending"} tone={integrationResult.data.miniAppConfigured ? "good" : "warning"} />
                <StatusBadge label={integrationResult.data.backendConnected ? "Backend connected" : "Backend not connected"} tone={integrationResult.data.backendConnected ? "good" : "warning"} />
                <StatusBadge label={integrationResult.data.webhookConfigured ? "Webhook configured" : "Webhook pending"} tone={integrationResult.data.webhookConfigured ? "good" : "warning"} />
                <StatusBadge label={integrationResult.data.paymentsConfigured ? "Payments configured" : "Payments pending"} tone={integrationResult.data.paymentsConfigured ? "good" : "warning"} />
              </div>
            ) : (
              <ErrorBlock error={integrationResult.error} />
            )}
          </SectionCard>
        </div>

        <SectionCard title="Latest Activity" description="Demo events shown until backend analytics are connected.">
          {activityResult.ok ? (
            <div className="divide-y divide-line">
              {activityResult.data.map((event) => (
                <div key={event.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="font-medium text-ink">{event.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{event.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <ErrorBlock error={activityResult.error} />
          )}
        </SectionCard>
      </div>
    </DashboardShell>
  );
}
