import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { DataTable } from "@/components/DataTable";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { parseDateRange } from "@/config/dateRanges";
import { ordersList } from "@/features/tenant/mockPanelData";

const toneForPayment = (status: string) => {
  if (status === "Оплачен") return "good" as const;
  if (status === "Ожидает") return "warning" as const;
  if (status === "Отменён") return "danger" as const;
  return "muted" as const;
};

const toneForGeneration = (status: string) => {
  if (status === "Готов") return "good" as const;
  if (status === "Генерация" || status === "Ожидает оплаты") return "warning" as const;
  return "muted" as const;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function OrdersPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);

  return (
    <CreatorPanelShell dateRange={period} requiredPermission="view_finance">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Заказы"
          description="Демо-таблица заказов и статусов генерации."
          badges={[
            { label: "Frontend demo", tone: "muted" },
            { label: "Backend не подключён", tone: "warning" },
            { label: "Данные демонстрационные", tone: "muted" }
          ]}
        />

        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Это демо-заказы. Реальные заказы и статусы генерации будут подключены позже.
        </div>

        <SectionCard title="Заказы и отчёты">
          <DataTable
            columns={["Заказ", "Продукт", "Клиент", "Сумма", "Оплата", "Генерация", "Дата", "Действие"]}
            rows={ordersList}
            renderRow={(order) => (
              <tr key={order.id}>
                <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{order.id}</td>
                <td className="px-4 py-3 text-slate-700">{order.product}</td>
                <td className="px-4 py-3 text-slate-700">{order.clientName}</td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-700">{order.amount}</td>
                <td className="px-4 py-3">
                  <StatusBadge label={order.paymentStatus} tone={toneForPayment(order.paymentStatus)} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge label={order.generationStatus} tone={toneForGeneration(order.generationStatus)} />
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                  {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-slate-400">—</span>
                </td>
              </tr>
            )}
          />
        </SectionCard>
      </div>
    </CreatorPanelShell>
  );
}
