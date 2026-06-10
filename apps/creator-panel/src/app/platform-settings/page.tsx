import { ComingSoonPanel } from "@/components/ComingSoonPanel";
import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { DemoBackendBanner } from "@/components/DemoBackendBanner";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { mockPageBadges } from "@/config/demoPageLabels";
import { parseDateRange } from "@/config/dateRanges";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function PlatformSettingsPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);

  return (
    <CreatorPanelShell dateRange={period} requiredPermission="manage_platform_settings">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Настройки платформы"
          description="Аккаунт, уведомления, интеграции, Telegram, платежи и статус backend — будут подключены позже."
          badges={[...mockPageBadges]}
        />

        <DemoBackendBanner>
          Это демо-настройки платформы. Реальный аккаунт, уведомления и интеграции будут доступны после подключения
          backend.
        </DemoBackendBanner>

        <SectionCard title="Статус подключения">
          <div className="flex flex-wrap gap-2">
            <StatusBadge label="Backend не подключён" tone="warning" />
            <StatusBadge label="Локальный черновик" tone="warning" />
          </div>
        </SectionCard>

        <div className="grid gap-4 md:grid-cols-2">
          <ComingSoonPanel
            title="Аккаунт"
            description="Профиль креатора, email и безопасность будут настроены после подключения auth backend."
          />
          <ComingSoonPanel
            title="Уведомления"
            description="Email и Telegram-уведомления о заказах и выплатах — после backend."
          />
          <ComingSoonPanel
            title="Интеграции"
            description="Webhook, API-ключи и внешние сервисы — через backend."
          />
          <ComingSoonPanel
            title="Telegram"
            description="Telegram bot, Mini App и webhook для заказов — через backend."
          />
          <ComingSoonPanel
            title="Платежи"
            description="Платёжный провайдер, статусы оплат и payout — через backend."
          />
          <ComingSoonPanel
            title="Backend"
            description="Auth, persistence, orders/finance API и audit log — после завершения frontend contracts."
          />
        </div>
      </div>
    </CreatorPanelShell>
  );
}
