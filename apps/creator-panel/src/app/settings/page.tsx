import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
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
    <CreatorPanelShell dateRange={period} requiredPermission="manage_settings">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Конструктор приложения"
          description="Настройте бренд, дизайн, тексты, продукты, цены и превью вашего Mini App."
          badgeLabel="Локальный черновик"
          badgeTone="warning"
        />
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
    </CreatorPanelShell>
  );
}
