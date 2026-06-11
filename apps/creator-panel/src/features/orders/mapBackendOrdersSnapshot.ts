import type { CreatorOrderRecord, CreatorOrderPeriod } from "@astro/api-contracts";
import type { DateRangeKey } from "@/config/types";
import { dateRanges } from "@/config/dateRanges";
import type {
  OrdersKpi,
  OrdersMockSnapshot,
  OrdersOrderRow,
  OrdersPipelineStage
} from "@/features/tenant/mockOrdersData";
import { fetchCreatorOrders } from "@/features/api/ordersApi";

const PRODUCT_LABELS: Record<string, string> = {
  free: "Бесплатный разбор",
  low_ticket_personal_growth: "Личность и потенциал",
  low_ticket_money: "Деньги и карьера",
  low_ticket_relationships: "Отношения",
  main_product: "Полный персональный разбор"
};

const PRODUCT_FILTER_OPTIONS = [
  { value: "all", label: "Все продукты" },
  { value: "free", label: "Бесплатный разбор" },
  { value: "low_ticket_personal_growth", label: "Личность и потенциал" },
  { value: "low_ticket_money", label: "Деньги и карьера" },
  { value: "low_ticket_relationships", label: "Отношения" },
  { value: "main_product", label: "Полный персональный разбор" }
];

const PAYMENT_FILTER_OPTIONS = [
  { value: "all", label: "Все статусы оплаты" },
  { value: "Оплачен", label: "Оплачен" },
  { value: "Ожидает", label: "Ожидает" },
  { value: "Отменён", label: "Отменён" }
];

const GENERATION_FILTER_OPTIONS = [
  { value: "all", label: "Все статусы генерации" },
  { value: "Готов", label: "Готов" },
  { value: "Генерация", label: "Генерация" },
  { value: "Ожидает оплаты", label: "Ожидает оплаты" },
  { value: "Ошибка", label: "Ошибка" },
  { value: "—", label: "—" }
];

function formatCount(value: number) {
  return value.toLocaleString("ru-RU");
}

function formatCurrency(value: number) {
  return `${formatCount(value)} ₽`;
}

function toCreatorPeriod(period: DateRangeKey): CreatorOrderPeriod {
  return period;
}

function mapPaymentStatus(order: CreatorOrderRecord): OrdersOrderRow["paymentStatus"] {
  if (order.paymentStatus === "free" || order.paymentStatus === "paid") {
    return "Оплачен";
  }
  if (order.paymentStatus === "pending_payment" || order.paymentStatus === "manual") {
    return "Ожидает";
  }
  if (order.paymentStatus === "failed" || order.paymentStatus === "refunded") {
    return "Отменён";
  }
  return "Ожидает";
}

function mapGenerationStatus(order: CreatorOrderRecord): OrdersOrderRow["generationStatus"] {
  if (order.generationStatus === "completed") {
    if (order.paymentStatus === "pending_payment" || order.paymentStatus === "manual") {
      return "Готов";
    }
    return "Готов";
  }
  if (order.generationStatus === "generating") {
    return "Генерация";
  }
  if (order.generationStatus === "pending") {
    return "Ожидает оплаты";
  }
  return "Ошибка";
}

function mapDeliveryStatus(order: CreatorOrderRecord): OrdersOrderRow["deliveryStatus"] {
  if (order.deliveryStatus === "delivered") {
    return "Доставлен";
  }
  if (order.deliveryStatus === "ready") {
    return "В очереди";
  }
  if (order.deliveryStatus === "failed") {
    return "Не доставлен";
  }
  return "—";
}

function mapSource(): OrdersOrderRow["source"] {
  return "Telegram";
}

function mapOrderRow(order: CreatorOrderRecord): OrdersOrderRow {
  const productLabel = PRODUCT_LABELS[order.productType] ?? order.productType;

  return {
    orderId: order.id,
    clientName: order.client.name ?? "Клиент",
    product: productLabel,
    productTypeId: order.productType,
    amount: formatCurrency(order.amount),
    currency: order.currency,
    paymentStatus: mapPaymentStatus(order),
    generationStatus: mapGenerationStatus(order),
    deliveryStatus: mapDeliveryStatus(order),
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    source: mapSource(),
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus:
        order.productType === "main_product" ? "Анкета заполнена" : "Анкета не требуется",
      reportUrlPlaceholder: order.report.generationId
        ? `/reports/result/${order.report.generationId}`
        : "—",
      internalNotesPlaceholder:
        order.paymentStatus === "pending_payment"
          ? "Ожидает оплату через Robokassa checkout или manual payment."
          : order.paymentStatus === "paid"
            ? "Оплачен через backend (Robokassa ResultURL или manual payment)."
            : "Отчёт создан через backend generation API."
    }
  };
}

function buildSummaryCards(orders: OrdersOrderRow[], periodLabel: string): OrdersKpi[] {
  const paid = orders.filter((order) => order.paymentStatus === "Оплачен").length;
  const pendingPayment = orders.filter((order) => order.paymentStatus === "Ожидает").length;
  const generating = orders.filter((order) => order.generationStatus === "Генерация").length;
  const ready = orders.filter((order) => order.generationStatus === "Готов").length;
  const generationErrors = orders.filter((order) => order.generationStatus === "Ошибка").length;
  const revenue = orders.reduce((sum, order) => {
    const digits = Number(order.amount.replace(/[^\d]/g, ""));
    return sum + (Number.isFinite(digits) ? digits : 0);
  }, 0);
  const averageCheck = paid > 0 ? Math.round(revenue / paid) : 0;

  return [
    { label: "Всего заказов", value: formatCount(orders.length), helper: `API · ${periodLabel}` },
    { label: "Оплачено", value: formatCount(paid), helper: `API · ${periodLabel}` },
    { label: "Ожидают оплаты", value: formatCount(pendingPayment), helper: `API · ${periodLabel}` },
    { label: "Генерируются", value: formatCount(generating), helper: `API · ${periodLabel}` },
    { label: "Готовы", value: formatCount(ready), helper: `API · ${periodLabel}` },
    { label: "Ошибки генерации", value: formatCount(generationErrors), helper: `API · ${periodLabel}` },
    { label: "Выручка", value: formatCurrency(revenue), helper: `Paid orders · ${periodLabel}` },
    { label: "Средний чек", value: formatCurrency(averageCheck), helper: `API · ${periodLabel}` }
  ];
}

function buildPipeline(orders: OrdersOrderRow[]): OrdersPipelineStage[] {
  return [
    {
      id: "created",
      label: "Создан",
      count: orders.length,
      explanation: "Checkout или legacy generate"
    },
    {
      id: "awaiting_payment",
      label: "Ожидает оплаты",
      count: orders.filter((order) => order.paymentStatus === "Ожидает").length,
      explanation: "Pending checkout / legacy post-gen orders"
    },
    {
      id: "paid",
      label: "Оплачен",
      count: orders.filter((order) => order.paymentStatus === "Оплачен").length,
      explanation: "Robokassa ResultURL или manual payment"
    },
    {
      id: "generating",
      label: "Генерация",
      count: orders.filter((order) => order.generationStatus === "Генерация").length,
      explanation: "Генерация в процессе"
    },
    {
      id: "ready",
      label: "Готов",
      count: orders.filter((order) => order.generationStatus === "Готов").length,
      explanation: "Отчёт сгенерирован"
    },
    {
      id: "delivered",
      label: "Доставлен",
      count: orders.filter((order) => order.deliveryStatus === "Доставлен").length,
      explanation: "Delivery placeholder"
    },
    {
      id: "error",
      label: "Ошибка",
      count: orders.filter((order) => order.generationStatus === "Ошибка").length,
      explanation: "Сбой генерации"
    },
    {
      id: "cancelled",
      label: "Отменён",
      count: orders.filter((order) => order.paymentStatus === "Отменён").length,
      explanation: "Отменённые заказы"
    }
  ];
}

export async function mapBackendOrdersSnapshot(period: DateRangeKey): Promise<OrdersMockSnapshot> {
  const creatorPeriod = toCreatorPeriod(period);
  const periodLabel = dateRanges.find((range) => range.key === period)?.labelRu ?? period;
  const response = await fetchCreatorOrders({ period: creatorPeriod, limit: 50 });
  const orders = response.items.map(mapOrderRow);

  return {
    periodLabel,
    summaryCards: buildSummaryCards(orders, periodLabel),
    pipeline: buildPipeline(orders),
    orders,
    productFilterOptions: PRODUCT_FILTER_OPTIONS,
    paymentFilterOptions: PAYMENT_FILTER_OPTIONS,
    generationFilterOptions: GENERATION_FILTER_OPTIONS
  };
}
