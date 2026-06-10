import { DashboardShell } from "@/components/DashboardShell";
import { ErrorBlock } from "@/components/ErrorBlock";
import { parseDateRange } from "@/config/dateRanges";
import { creatorRepository } from "@/features/dataSource";
import { authRepository } from "@/features/auth/sessionResolver";
import { TenantSettingsForm } from "@/features/tenant/TenantSettingsForm";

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
          <h1 className="text-2xl font-semibold text-ink">Настройка приложения</h1>
          <p className="mt-1 text-sm text-slate-500">
            Mini App Builder для бренда, текстов, продуктов и дизайна. Сохранение локально влияет только на Creator Panel;
            превью отправляет текущую конфигурацию в Mini App.
          </p>
        </div>
        {profileResult.ok ? (
          <>
            <TenantSettingsForm creatorDisplayName={profileResult.data.displayName} />
            {session ? (
              <div className="rounded-lg border border-line bg-white p-5 shadow-sm">
                <h2 className="text-base font-semibold text-ink">Session Permissions</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {session.permissions.map((permission) => (
                    <span key={permission} className="rounded-full bg-panel px-3 py-1 text-xs font-medium text-ink">
                      {permission}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </>
        ) : (
          <ErrorBlock error={profileResult.error} />
        )}
      </div>
    </DashboardShell>
  );
}
