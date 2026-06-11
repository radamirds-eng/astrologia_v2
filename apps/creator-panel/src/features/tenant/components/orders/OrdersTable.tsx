"use client";

import { Fragment, useState } from "react";
import { DataTable } from "@/components/DataTable";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import type { OrdersOrderRow } from "../../mockOrdersData";
import { OrderDetailPreview } from "./OrderDetailPreview";

type OrdersTableProps = {
  orders: OrdersOrderRow[];
  emptyMessage?: string;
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

export function OrdersTable({ orders, emptyMessage }: OrdersTableProps) {
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  function toggleOrder(orderId: string) {
    setExpandedOrderId((current) => (current === orderId ? null : orderId));
  }

  if (orders.length === 0) {
    return (
      <SectionCard title="Заказы и отчёты" description="Нет заказов по выбранным фильтрам.">
        <p className="text-sm text-slate-600">
          {emptyMessage ?? "Попробуйте изменить фильтры или период."}
        </p>
      </SectionCard>
    );
  }

  return (
    <SectionCard
      title="Заказы и отчёты"
      description="Демо-список заказов с оплатой, генерацией и доставкой. Нажмите «Подробнее» для деталей."
    >
      <div className="space-y-4 lg:hidden">
        {orders.map((order) => {
          const isExpanded = expandedOrderId === order.orderId;

          return (
            <div key={order.orderId} className="rounded-md border border-line bg-panel p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="break-all text-sm font-semibold text-ink">{order.orderId}</p>
                  <p className="mt-1 text-sm text-slate-700">{order.product}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {order.clientName} · {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                  </p>
                </div>
                <p className="text-sm font-medium text-ink">{order.amount}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <StatusBadge label={order.paymentStatus} tone={paymentTone(order.paymentStatus)} />
                <StatusBadge label={order.generationStatus} tone={generationTone(order.generationStatus)} />
                <StatusBadge label={order.deliveryStatus} tone={deliveryTone(order.deliveryStatus)} />
              </div>
              <button
                type="button"
                onClick={() => toggleOrder(order.orderId)}
                className="mt-3 text-sm font-medium text-ink underline-offset-2 hover:underline"
              >
                {isExpanded ? "Скрыть детали" : "Подробнее"}
              </button>
              {isExpanded ? (
                <div className="mt-3">
                  <OrderDetailPreview order={order} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="hidden lg:block">
        <div className="overflow-x-auto">
          <DataTable
            columns={[
              "Заказ",
              "Продукт",
              "Клиент",
              "Сумма",
              "Оплата",
              "Генерация",
              "Доставка",
              "Источник",
              "Дата",
              "Действие"
            ]}
            rows={orders}
            renderRow={(order) => {
              const isExpanded = expandedOrderId === order.orderId;

              return (
                <Fragment key={order.orderId}>
                  <tr>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">
                      <span className="break-all">{order.orderId}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{order.product}</td>
                    <td className="px-4 py-3 text-slate-700">{order.clientName}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{order.amount}</td>
                    <td className="px-4 py-3">
                      <StatusBadge label={order.paymentStatus} tone={paymentTone(order.paymentStatus)} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge label={order.generationStatus} tone={generationTone(order.generationStatus)} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge label={order.deliveryStatus} tone={deliveryTone(order.deliveryStatus)} />
                    </td>
                    <td className="px-4 py-3 text-slate-700">{order.source}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                      {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleOrder(order.orderId)}
                        className="text-sm font-medium text-ink underline-offset-2 hover:underline"
                      >
                        {isExpanded ? "Скрыть" : "Подробнее"}
                      </button>
                    </td>
                  </tr>
                  {isExpanded ? (
                    <tr>
                      <td colSpan={10} className="bg-panel px-4 py-4">
                        <OrderDetailPreview order={order} />
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              );
            }}
          />
        </div>
      </div>
    </SectionCard>
  );
}
