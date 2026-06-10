import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { ErrorBlock } from "@/components/ErrorBlock";
import { builderPageBadges } from "@/config/demoPageLabels";
import { parseDateRange } from "@/config/dateRanges";
import { creatorRepository } from "@/features/dataSource";
import { authRepository } from "@/features/auth/sessionResolver";
import { isCreatorApiDataSource } from "@/config/env";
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
    <CreatorPanelShell dateRange={period} requiredPermission="edit_settings">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Конструктор приложения"
          description="Настройте бренд, дизайн, тексты, продукты, цены и превью вашего Mini App."
          badges={[...builderPageBadges]}
        />
        <p className="text-sm text-slate-600">
          {isCreatorApiDataSource()
            ? "Черновик настроек сохраняется на backend. Публикация делает конфигурацию доступной для Mini App runtime."
            : "Все изменения сохраняются локально в браузере. Для backend-сохранения и публикации включите API-режим."}
        </p>
        {profileResult.ok ? (
          <TenantSettingsForm
            creatorDisplayName={profileResult.data.displayName}
            sessionPermissions={session?.permissions}
            canPublish={session?.permissions.includes("publish_tenant") ?? true}
          />
        ) : (
          <ErrorBlock error={profileResult.error} />
        )}
      </div>
    </CreatorPanelShell>
  );
}
