import { DashboardShell } from "@/components/DashboardShell";
import { ErrorBlock } from "@/components/ErrorBlock";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { parseDateRange } from "@/config/dateRanges";
import { appEnv, isApiDataSource } from "@/config/env";
import { integrationRepository } from "@/features/dataSource";
import { authRepository } from "@/features/auth/sessionResolver";

const statusLabel = (value: boolean) => (value ? "Configured" : "Pending backend");

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function IntegrationPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);
  const [integrationResult, sessionResult] = await Promise.all([
    integrationRepository.getIntegrationStatus(),
    authRepository.getCurrentSession()
  ]);
  const session = sessionResult.ok ? sessionResult.data : null;
  const apiMisconfigured = isApiDataSource() && !appEnv.apiBaseUrl;
  const checklist = [
    "C# backend exposes authenticated creator profile and analytics endpoints.",
    "Backend validates and persists Telegram Mini App events.",
    "Webhook ownership and event delivery are configured server-side.",
    "Payment provider integration, refunds, balances, and payouts are backend-owned.",
    "Frontend swaps local adapters for backend clients after contracts are finalized."
  ];

  return (
    <DashboardShell dateRange={period} requiredPermission="manage_integration">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Integration</h1>
          <p className="mt-1 text-sm text-slate-500">Readiness shell separating frontend display responsibilities from future C# backend ownership.</p>
        </div>

        <SectionCard title="Auth Mode Status">
          <div className="grid gap-3 sm:grid-cols-2">
            <StatusBadge label={`Auth mode: ${appEnv.authMode}`} tone={appEnv.authMode === "backend" ? "good" : "muted"} />
            <StatusBadge label={session ? `Session: ${session.status}` : "Session unavailable"} tone={session?.status === "authenticated" || session?.status === "demo" ? "good" : "warning"} />
          </div>
          {session ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {session.permissions.map((permission) => (
                <StatusBadge key={permission} label={permission} tone="muted" />
              ))}
            </div>
          ) : null}
        </SectionCard>

        <SectionCard title="API Mode Status">
          <div className="grid gap-3 sm:grid-cols-2">
            <StatusBadge label={`Data source: ${appEnv.dataSource}`} tone={apiMisconfigured ? "warning" : "good"} />
            <StatusBadge label={appEnv.apiBaseUrl ? "API base URL set" : "API base URL missing"} tone={appEnv.apiBaseUrl ? "good" : "warning"} />
          </div>
          {apiMisconfigured ? (
            <p className="mt-3 text-sm text-amber-700">NEXT_PUBLIC_DATA_SOURCE=api requires NEXT_PUBLIC_API_BASE_URL. The API adapter returns a typed configuration error instead of crashing.</p>
          ) : null}
        </SectionCard>

        <SectionCard title="Current Integration Values">
          {integrationResult.ok ? (
            <dl className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-line bg-panel p-4">
                <dt className="text-sm text-slate-500">Audience app URL</dt>
                <dd className="mt-1 font-medium text-ink">{integrationResult.data.audienceAppUrl}</dd>
              </div>
              <div className="rounded-lg border border-line bg-panel p-4">
                <dt className="text-sm text-slate-500">Telegram bot username</dt>
                <dd className="mt-1 font-medium text-ink">{integrationResult.data.telegramBotUsername}</dd>
              </div>
            </dl>
          ) : (
            <ErrorBlock error={integrationResult.error} />
          )}
        </SectionCard>

        <SectionCard title="Readiness Status">
          {integrationResult.ok ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <StatusBadge label={`Mini App: ${statusLabel(integrationResult.data.miniAppConfigured)}`} tone={integrationResult.data.miniAppConfigured ? "good" : "warning"} />
              <StatusBadge label={`Backend: ${statusLabel(integrationResult.data.backendConnected)}`} tone={integrationResult.data.backendConnected ? "good" : "warning"} />
              <StatusBadge label={`Webhook: ${statusLabel(integrationResult.data.webhookConfigured)}`} tone={integrationResult.data.webhookConfigured ? "good" : "warning"} />
              <StatusBadge label={`Payments: ${statusLabel(integrationResult.data.paymentsConfigured)}`} tone={integrationResult.data.paymentsConfigured ? "good" : "warning"} />
            </div>
          ) : (
            <ErrorBlock error={integrationResult.error} />
          )}
        </SectionCard>

        <SectionCard title="Frontend Env Keys">
          <ul className="grid gap-2 text-sm text-slate-700 md:grid-cols-2">
            {[
              "NEXT_PUBLIC_DATA_SOURCE",
              "NEXT_PUBLIC_AUTH_MODE",
              "NEXT_PUBLIC_API_BASE_URL",
              "NEXT_PUBLIC_CREATOR_PANEL_URL",
              "NEXT_PUBLIC_AUDIENCE_APP_URL",
              "NEXT_PUBLIC_TELEGRAM_BOT_USERNAME"
            ].map((key) => (
              <li key={key} className="rounded-lg border border-line bg-panel p-3 font-mono text-xs">{key}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-600">Backend auth tokens, payment secrets, webhook secrets, and provider credentials must never be exposed through public frontend env variables.</p>
        </SectionCard>

        <SectionCard title="Backend Checklist">
          <ul className="space-y-3 text-sm text-slate-700">
            {checklist.map((item) => (
              <li key={item} className="rounded-lg border border-line bg-panel p-3">{item}</li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </DashboardShell>
  );
}
