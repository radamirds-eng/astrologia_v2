import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { DemoBackendBanner } from "@/components/DemoBackendBanner";
import { mockPageBadges } from "@/config/demoPageLabels";
import { parseDateRange } from "@/config/dateRanges";
import { OrdersDashboard } from "@/features/tenant/components/orders/OrdersDashboard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function OrdersPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);

  return (
    // TODO(BACKEND-FE-CONTRACTS-01): replace view_finance with view_orders when backend adds it.
    <CreatorPanelShell dateRange={period} requiredPermission="view_finance">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Заказы"
          description="Демо-центр заказов, оплат и статусов генерации разборов."
          badges={[...mockPageBadges]}
        />

        <DemoBackendBanner>
          Это демо-заказы и оплаты. Реальные заказы, оплаты и статусы генерации будут подключены позже.
        </DemoBackendBanner>

        <OrdersDashboard period={period} />
      </div>
    </CreatorPanelShell>
  );
}
