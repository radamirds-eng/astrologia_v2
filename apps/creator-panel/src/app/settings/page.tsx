import { DashboardShell } from "@/components/DashboardShell";
import { ErrorBlock } from "@/components/ErrorBlock";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { parseDateRange } from "@/config/dateRanges";
import { creatorRepository } from "@/features/dataSource";
import { authRepository } from "@/features/auth/sessionResolver";
import { DEFAULT_TENANT_RUNTIME_CONFIG } from "@astro/api-contracts";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function SettingsPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);
  const [profileResult, sessionResult] = await Promise.all([creatorRepository.getProfile(), authRepository.getCurrentSession()]);
  const session = sessionResult.ok ? sessionResult.data : null;
  const runtimeConfig = DEFAULT_TENANT_RUNTIME_CONFIG;

  return (
    <DashboardShell dateRange={period} requiredPermission="manage_settings">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Mini App Settings</h1>
          <p className="mt-1 text-sm text-slate-500">Локальная демо-конфигурация для бренда, продуктовой матрицы и дизайна. Сохранение в backend пока не подключено.</p>
        </div>
        {profileResult.ok ? (
          <>
            <SectionCard title="Backend Save Pending">
              <p className="text-sm text-slate-600">Этот экран готовит безопасную структуру для будущей tenant-персистентности. Пока всё работает как read-only demo state.</p>
            </SectionCard>
            <SectionCard title="Brand">
              <dl className="grid gap-4 md:grid-cols-2">
                {[
                  ["Creator display name", profileResult.data.displayName],
                  ["Visible brand", runtimeConfig.brand.visibleName],
                  ["Welcome title", runtimeConfig.brand.welcomeTitle],
                  ["Welcome subtitle", runtimeConfig.brand.welcomeSubtitle],
                  ["Hero title", runtimeConfig.brand.heroTitle],
                  ["Hero subtitle", runtimeConfig.brand.heroSubtitle]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-line bg-panel p-4">
                    <dt className="text-sm text-slate-500">{label}</dt>
                    <dd className="mt-1 font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </SectionCard>

            <SectionCard title="Products & Prices">
              <div className="space-y-3">
                {runtimeConfig.products
                  .slice()
                  .sort((left, right) => left.sortOrder - right.sortOrder)
                  .map((product) => (
                    <div key={product.productType} className="rounded-lg border border-line bg-panel p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-ink">{product.title}</p>
                          <p className="mt-1 text-sm text-slate-500">{product.shortDescription}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <StatusBadge label={product.productType} tone="good" />
                          <StatusBadge label={product.priceLabel} tone={product.amountRub === 0 ? "good" : "muted"} />
                          <StatusBadge label={product.enabled ? "enabled" : "disabled"} tone={product.enabled ? "good" : "warning"} />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </SectionCard>

            <SectionCard title="Design">
              <dl className="grid gap-4 md:grid-cols-2">
                {[
                  ["Active design", profileResult.data.activeDesignId],
                  ["Preview override allowed", runtimeConfig.design.allowPreviewOverride ? "Yes" : "No"],
                  ["Design registry source", "apps/miniapp/src/features/miniapp/designs/registry.ts"],
                  ["Default design folder", "apps/miniapp/src/features/miniapp/designs/wireframe"]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-line bg-panel p-4">
                    <dt className="text-sm text-slate-500">{label}</dt>
                    <dd className="mt-1 font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </SectionCard>

            <SectionCard title="Support & Legal">
              <dl className="grid gap-4 md:grid-cols-2">
                {[
                  [runtimeConfig.support.languageLabel, runtimeConfig.support.languageValue],
                  [runtimeConfig.support.supportLabel, runtimeConfig.support.supportValue],
                  [runtimeConfig.support.privacyLabel, runtimeConfig.support.privacyUrl],
                  [runtimeConfig.support.termsLabel, runtimeConfig.support.termsUrl]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-line bg-panel p-4">
                    <dt className="text-sm text-slate-500">{label}</dt>
                    <dd className="mt-1 font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </SectionCard>

            <SectionCard title="Payments Placeholder">
              <div className="space-y-3">
                <p className="text-sm text-slate-600">{runtimeConfig.payments.providerNote}</p>
                <div className="flex flex-wrap gap-2">
                  {runtimeConfig.payments.topUpPresetAmounts.map((amount) => (
                    <StatusBadge key={amount} label={`${amount} ₽`} tone="muted" />
                  ))}
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {runtimeConfig.payments.methods.map((method) => (
                    <div key={method.id} className="rounded-lg border border-line bg-panel p-4">
                      <p className="font-medium text-ink">{method.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{method.description}</p>
                    </div>
                  ))}
                </div>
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
