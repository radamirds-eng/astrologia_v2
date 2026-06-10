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
          badges={[
            { label: "Локальный черновик", tone: "warning" },
            { label: "Backend не подключён", tone: "warning" },
            { label: "Preview доступно", tone: "good" }
          ]}
        />
        <p className="text-sm text-slate-600">
          Все изменения сейчас сохраняются локально в браузере. Backend-сохранение будет подключено позже.
        </p>
        {profileResult.ok ? (
          <TenantSettingsForm
            creatorDisplayName={profileResult.data.displayName}
            sessionPermissions={session?.permissions}
          />
        ) : (
          <ErrorBlock error={profileResult.error} />
        )}
      </div>
    </CreatorPanelShell>
  );
}
