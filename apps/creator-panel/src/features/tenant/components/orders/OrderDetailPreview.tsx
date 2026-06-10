import { StatusBadge } from "@/components/StatusBadge";
import type { OrdersOrderRow } from "../../mockOrdersData";

type OrderDetailPreviewProps = {
  order: OrdersOrderRow;
};

function paymentTone(status: OrdersOrderRow["paymentStatus"]): "good" | "warning" | "danger" | "muted" {
  if (status === "Оплачен") return "good";
  if (status === "Ожидает") return "warning";
  if (status === "Отменён") return "danger";
  return "muted";
}

function generationTone(status: OrdersOrderRow["generationStatus"]): "good" | "warning" | "danger" | "muted" {
  if (status === "Готов") return "good";
  if (status === "Генерация" || status === "Ожидает оплаты") return "warning";
  if (status === "Ошибка") return "danger";
  return "muted";
}

function deliveryTone(status: OrdersOrderRow["deliveryStatus"]): "good" | "warning" | "muted" {
  if (status === "Доставлен") return "good";
  if (status === "В очереди" || status === "Не доставлен") return "warning";
  return "muted";
}

export function OrderDetailPreview({ order }: OrderDetailPreviewProps) {
  return (
    <div className="rounded-md border border-line bg-white p-4">
      <p className="text-sm font-medium text-ink">Детали заказа {order.orderId}</p>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-slate-500">Клиент</dt>
          <dd className="mt-0.5 font-medium text-ink">{order.clientName}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Продукт</dt>
          <dd className="mt-0.5 font-medium text-ink">{order.product}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Данные рождения</dt>
          <dd className="mt-0.5 text-ink">{order.detail.birthDataStatus}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Анкета</dt>
          <dd className="mt-0.5 text-ink">{order.detail.questionnaireStatus}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Источник</dt>
          <dd className="mt-0.5 text-ink">{order.source}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Обновлён</dt>
          <dd className="mt-0.5 text-ink">{new Date(order.updatedAt).toLocaleString("ru-RU")}</dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-2">
        <StatusBadge label={order.paymentStatus} tone={paymentTone(order.paymentStatus)} />
        <StatusBadge label={order.generationStatus} tone={generationTone(order.generationStatus)} />
        <StatusBadge label={order.deliveryStatus} tone={deliveryTone(order.deliveryStatus)} />
      </div>

      <div className="mt-4 space-y-2 text-sm">
        <p>
          <span className="text-slate-500">Ссылка на отчёт: </span>
          <span className="break-all text-ink">{order.detail.reportUrlPlaceholder}</span>
        </p>
        <p>
          <span className="text-slate-500">Внутренняя заметка: </span>
          <span className="text-ink">{order.detail.internalNotesPlaceholder}</span>
        </p>
      </div>
    </div>
  );
}
