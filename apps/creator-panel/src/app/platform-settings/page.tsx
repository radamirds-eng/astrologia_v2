import { ComingSoonPanel } from "@/components/ComingSoonPanel";
import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { parseDateRange } from "@/config/dateRanges";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function PlatformSettingsPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);

  return (
    <CreatorPanelShell dateRange={period} requiredPermission="manage_settings">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Настройки платформы"
          description="Аккаунт, уведомления и интеграции — placeholder до backend."
          badges={[
            { label: "Frontend demo", tone: "muted" },
            { label: "Backend не подключён", tone: "warning" }
          ]}
        />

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
            title="Язык интерфейса"
            description="Выбор языка Creator Panel — в планах PANEL-FE-07."
          />
          <ComingSoonPanel
            title="Уведомления"
            description="Email и Telegram-уведомления о заказах и выплатах — после backend."
          />
          <ComingSoonPanel
            title="Интеграции"
            description="Telegram bot, webhook и платёжный провайдер — через backend."
          />
        </div>
      </div>
    </CreatorPanelShell>
  );
}
