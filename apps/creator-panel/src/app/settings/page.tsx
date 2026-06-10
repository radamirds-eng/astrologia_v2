import { DashboardShell } from "@/components/DashboardShell";
import { ErrorBlock } from "@/components/ErrorBlock";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { parseDateRange } from "@/config/dateRanges";
import { creatorRepository } from "@/features/dataSource";
import { authRepository } from "@/features/auth/sessionResolver";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function SettingsPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);
  const [profileResult, sessionResult] = await Promise.all([creatorRepository.getProfile(), authRepository.getCurrentSession()]);
  const session = sessionResult.ok ? sessionResult.data : null;

  return (
    <DashboardShell dateRange={period} requiredPermission="manage_settings">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Settings</h1>
          <p className="mt-1 text-sm text-slate-500">Read-only demo settings. No backend save action is implemented.</p>
        </div>
        {profileResult.ok ? (
          <>
            <SectionCard title="Backend Save Pending">
              <p className="text-sm text-slate-600">Settings are read-only for now. Saving changes waits for backend auth and profile update contracts.</p>
            </SectionCard>
            <SectionCard title="Creator And App Settings">
              <dl className="grid gap-4 md:grid-cols-2">
                {[
                  ["Creator display name", profileResult.data.displayName],
                  ["Brand name", profileResult.data.brandName],
                  ["App name", profileResult.data.appName],
                  ["Active theme", profileResult.data.activeThemeId],
                  ["Public Mini App URL", profileResult.data.miniAppUrl ?? "Not set"],
                  ["Telegram bot username", profileResult.data.telegramBotUsername ?? "Not set"],
                  ["Support/contact", profileResult.data.supportContact ?? "Placeholder"]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-line bg-panel p-4">
                    <dt className="text-sm text-slate-500">{label}</dt>
                    <dd className="mt-1 font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </SectionCard>
            <SectionCard title="Enabled Reading Modes">
              <div className="flex flex-wrap gap-2">
                {profileResult.data.enabledReadingModeIds.map((modeId) => (
                  <StatusBadge key={modeId} label={modeId} tone="good" />
                ))}
              </div>
            </SectionCard>
            {session ? (
              <SectionCard title="Session Permissions">
                <div className="flex flex-wrap gap-2">
                  {session.permissions.map((permission) => (
                    <StatusBadge key={permission} label={permission} tone="good" />
                  ))}
                </div>
              </SectionCard>
            ) : null}
          </>
        ) : (
          <ErrorBlock error={profileResult.error} />
        )}
      </div>
    </DashboardShell>
  );
}
