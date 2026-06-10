import type { DateRangeKey } from "@/config/types";
import { dateRanges } from "@/config/dateRanges";

export type OrdersPaymentStatus = "Оплачен" | "Ожидает" | "Отменён";
export type OrdersGenerationStatus = "Готов" | "Генерация" | "Ожидает оплаты" | "Ошибка" | "—";
export type OrdersDeliveryStatus = "Доставлен" | "Не доставлен" | "В очереди" | "—";
export type OrdersSource = "Telegram" | "Прямой" | "Реферальная";

export type OrdersKpi = {
  label: string;
  value: string;
  helper: string;
};

export type OrdersPipelineStage = {
  id: string;
  label: string;
  count: number;
  explanation: string;
};

export type OrdersOrderDetail = {
  birthDataStatus: string;
  questionnaireStatus: string;
  reportUrlPlaceholder: string;
  internalNotesPlaceholder: string;
};

export type OrdersOrderRow = {
  orderId: string;
  clientName: string;
  product: string;
  productTypeId: string;
  amount: string;
  currency: string;
  paymentStatus: OrdersPaymentStatus;
  generationStatus: OrdersGenerationStatus;
  deliveryStatus: OrdersDeliveryStatus;
  createdAt: string;
  updatedAt: string;
  source: OrdersSource;
  detail: OrdersOrderDetail;
};

export type OrdersFilterOption = {
  value: string;
  label: string;
};

export type OrdersMockSnapshot = {
  periodLabel: string;
  summaryCards: OrdersKpi[];
  pipeline: OrdersPipelineStage[];
  orders: OrdersOrderRow[];
  productFilterOptions: OrdersFilterOption[];
  paymentFilterOptions: OrdersFilterOption[];
  generationFilterOptions: OrdersFilterOption[];
};

const PERIOD_SCALE: Record<DateRangeKey, number> = {
  today: 0.08,
  "7d": 1,
  "30d": 3.2,
  "90d": 7.5
};

const BASELINE_ORDERS: OrdersOrderRow[] = [
  {
    orderId: "ord-1042",
    clientName: "Анна",
    product: "Полный персональный разбор",
    productTypeId: "main_product",
    amount: "2 990 ₽",
    currency: "RUB",
    paymentStatus: "Оплачен",
    generationStatus: "Готов",
    deliveryStatus: "Доставлен",
    createdAt: "2026-06-09T14:22:00",
    updatedAt: "2026-06-09T15:10:00",
    source: "Telegram",
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus: "Анкета заполнена",
      reportUrlPlaceholder: "https://demo.astroguide.app/reports/ord-1042",
      internalNotesPlaceholder: "Разбор отправлен клиенту в Telegram."
    }
  },
  {
    orderId: "ord-1041",
    clientName: "Мария",
    product: "Личность и потенциал",
    productTypeId: "low_ticket_personal_growth",
    amount: "2 490 ₽",
    currency: "RUB",
    paymentStatus: "Оплачен",
    generationStatus: "Генерация",
    deliveryStatus: "В очереди",
    createdAt: "2026-06-08T11:05:00",
    updatedAt: "2026-06-08T11:42:00",
    source: "Прямой",
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus: "Анкета заполнена",
      reportUrlPlaceholder: "—",
      internalNotesPlaceholder: "Генерация в процессе, ETA ~5 мин."
    }
  },
  {
    orderId: "ord-1040",
    clientName: "Екатерина",
    product: "Деньги и карьера",
    productTypeId: "low_ticket_money",
    amount: "2 490 ₽",
    currency: "RUB",
    paymentStatus: "Ожидает",
    generationStatus: "Ожидает оплаты",
    deliveryStatus: "—",
    createdAt: "2026-06-07T18:40:00",
    updatedAt: "2026-06-07T18:40:00",
    source: "Реферальная",
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus: "Анкета не заполнена",
      reportUrlPlaceholder: "—",
      internalNotesPlaceholder: "Ожидает подтверждения оплаты."
    }
  },
  {
    orderId: "ord-1039",
    clientName: "Ольга",
    product: "Отношения",
    productTypeId: "low_ticket_relationships",
    amount: "2 490 ₽",
    currency: "RUB",
    paymentStatus: "Оплачен",
    generationStatus: "Готов",
    deliveryStatus: "Доставлен",
    createdAt: "2026-06-06T09:15:00",
    updatedAt: "2026-06-06T10:02:00",
    source: "Telegram",
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus: "Анкета заполнена",
      reportUrlPlaceholder: "https://demo.astroguide.app/reports/ord-1039",
      internalNotesPlaceholder: "Клиент открыл отчёт."
    }
  },
  {
    orderId: "ord-1038",
    clientName: "Демо-клиент",
    product: "Бесплатный разбор",
    productTypeId: "free",
    amount: "0 ₽",
    currency: "RUB",
    paymentStatus: "Оплачен",
    generationStatus: "Готов",
    deliveryStatus: "Доставлен",
    createdAt: "2026-06-05T16:30:00",
    updatedAt: "2026-06-05T16:45:00",
    source: "Telegram",
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus: "Анкета заполнена",
      reportUrlPlaceholder: "https://demo.astroguide.app/reports/ord-1038",
      internalNotesPlaceholder: "Бесплатный лид-магнит."
    }
  },
  {
    orderId: "ord-1037",
    clientName: "Анна",
    product: "Полный персональный разбор",
    productTypeId: "main_product",
    amount: "2 990 ₽",
    currency: "RUB",
    paymentStatus: "Оплачен",
    generationStatus: "Ошибка",
    deliveryStatus: "Не доставлен",
    createdAt: "2026-06-04T13:20:00",
    updatedAt: "2026-06-04T13:55:00",
    source: "Прямой",
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus: "Анкета заполнена",
      reportUrlPlaceholder: "—",
      internalNotesPlaceholder: "Ошибка генерации, требуется повторный запуск."
    }
  },
  {
    orderId: "ord-1036",
    clientName: "Мария",
    product: "Деньги и карьера",
    productTypeId: "low_ticket_money",
    amount: "2 490 ₽",
    currency: "RUB",
    paymentStatus: "Отменён",
    generationStatus: "—",
    deliveryStatus: "—",
    createdAt: "2026-06-03T10:00:00",
    updatedAt: "2026-06-03T10:15:00",
    source: "Telegram",
    detail: {
      birthDataStatus: "Данные рождения не заполнены",
      questionnaireStatus: "Анкета не заполнена",
      reportUrlPlaceholder: "—",
      internalNotesPlaceholder: "Клиент отменил заказ до оплаты."
    }
  },
  {
    orderId: "ord-1035",
    clientName: "Екатерина",
    product: "Личность и потенциал",
    productTypeId: "low_ticket_personal_growth",
    amount: "2 490 ₽",
    currency: "RUB",
    paymentStatus: "Оплачен",
    generationStatus: "Готов",
    deliveryStatus: "Не доставлен",
    createdAt: "2026-06-02T08:30:00",
    updatedAt: "2026-06-02T09:05:00",
    source: "Реферальная",
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus: "Анкета заполнена",
      reportUrlPlaceholder: "https://demo.astroguide.app/reports/ord-1035",
      internalNotesPlaceholder: "Отчёт готов, ожидает доставки в Telegram."
    }
  },
  {
    orderId: "ord-1034",
    clientName: "Ольга",
    product: "Отношения",
    productTypeId: "low_ticket_relationships",
    amount: "2 490 ₽",
    currency: "RUB",
    paymentStatus: "Ожидает",
    generationStatus: "Ожидает оплаты",
    deliveryStatus: "—",
    createdAt: "2026-06-01T19:10:00",
    updatedAt: "2026-06-01T19:10:00",
    source: "Прямой",
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus: "Анкета заполнена",
      reportUrlPlaceholder: "—",
      internalNotesPlaceholder: "Напоминание об оплате отправлено."
    }
  },
  {
    orderId: "ord-1033",
    clientName: "Демо-клиент",
    product: "Полный персональный разбор",
    productTypeId: "main_product",
    amount: "2 990 ₽",
    currency: "RUB",
    paymentStatus: "Оплачен",
    generationStatus: "Генерация",
    deliveryStatus: "В очереди",
    createdAt: "2026-05-31T12:00:00",
    updatedAt: "2026-05-31T12:18:00",
    source: "Telegram",
    detail: {
      birthDataStatus: "Данные рождения заполнены",
      questionnaireStatus: "Анкета заполнена",
      reportUrlPlaceholder: "—",
      internalNotesPlaceholder: "Генерация основного продукта."
    }
  }
];

const PRODUCT_FILTER_OPTIONS: OrdersFilterOption[] = [
  { value: "all", label: "Все продукты" },
  { value: "free", label: "Бесплатный разбор" },
  { value: "low_ticket_personal_growth", label: "Личность и потенциал" },
  { value: "low_ticket_money", label: "Деньги и карьера" },
  { value: "low_ticket_relationships", label: "Отношения" },
  { value: "main_product", label: "Полный персональный разбор" }
];

const PAYMENT_FILTER_OPTIONS: OrdersFilterOption[] = [
  { value: "all", label: "Все статусы оплаты" },
  { value: "Оплачен", label: "Оплачен" },
  { value: "Ожидает", label: "Ожидает" },
  { value: "Отменён", label: "Отменён" }
];

const GENERATION_FILTER_OPTIONS: OrdersFilterOption[] = [
  { value: "all", label: "Все статусы генерации" },
  { value: "Готов", label: "Готов" },
  { value: "Генерация", label: "Генерация" },
  { value: "Ожидает оплаты", label: "Ожидает оплаты" },
  { value: "Ошибка", label: "Ошибка" },
  { value: "—", label: "—" }
];

function scaleCount(value: number, scale: number) {
  return Math.max(0, Math.round(value * scale));
}

function formatCount(value: number) {
  return value.toLocaleString("ru-RU");
}

function formatCurrency(value: number) {
  return `${formatCount(value)} ₽`;
}

function buildScaledSummary(scale: number): OrdersKpi[] {
  const totalOrders = scaleCount(38, scale);
  const paid = scaleCount(28, scale);
  const pendingPayment = scaleCount(6, scale);
  const generating = scaleCount(4, scale);
  const ready = scaleCount(22, scale);
  const generationErrors = scaleCount(2, scale);
  const demoRevenue = scaleCount(84700, scale);
  const averageCheck = paid > 0 ? Math.round(demoRevenue / paid) : 0;

  return [
    { label: "Всего заказов", value: formatCount(totalOrders), helper: "Демо" },
    { label: "Оплачено", value: formatCount(paid), helper: "Демо" },
    { label: "Ожидают оплаты", value: formatCount(pendingPayment), helper: "Демо" },
    { label: "Генерируются", value: formatCount(generating), helper: "Демо" },
    { label: "Готовы", value: formatCount(ready), helper: "Демо" },
    { label: "Ошибки генерации", value: formatCount(generationErrors), helper: "Демо" },
    { label: "Демо-выручка", value: formatCurrency(demoRevenue), helper: "Демо" },
    { label: "Средний чек", value: formatCurrency(averageCheck), helper: "Демо" }
  ];
}

function buildScaledPipeline(scale: number): OrdersPipelineStage[] {
  return [
    {
      id: "created",
      label: "Создан",
      count: scaleCount(38, scale),
      explanation: "Заказ создан в Mini App"
    },
    {
      id: "awaiting_payment",
      label: "Ожидает оплаты",
      count: scaleCount(6, scale),
      explanation: "Клиент ещё не оплатил"
    },
    {
      id: "paid",
      label: "Оплачен",
      count: scaleCount(28, scale),
      explanation: "Оплата подтверждена"
    },
    {
      id: "generating",
      label: "Генерация",
      count: scaleCount(4, scale),
      explanation: "Разбор формируется"
    },
    {
      id: "ready",
      label: "Готов",
      count: scaleCount(22, scale),
      explanation: "Отчёт сгенерирован"
    },
    {
      id: "delivered",
      label: "Доставлен",
      count: scaleCount(18, scale),
      explanation: "Отчёт отправлен клиенту"
    },
    {
      id: "error",
      label: "Ошибка",
      count: scaleCount(2, scale),
      explanation: "Сбой генерации"
    },
    {
      id: "cancelled",
      label: "Отменён",
      count: scaleCount(4, scale),
      explanation: "Заказ отменён до завершения"
    }
  ];
}

export function getOrdersMockSnapshot(period: DateRangeKey): OrdersMockSnapshot {
  const scale = PERIOD_SCALE[period];
  const periodLabel = dateRanges.find((range) => range.key === period)?.labelRu ?? "7 дней";

  return {
    periodLabel,
    summaryCards: buildScaledSummary(scale),
    pipeline: buildScaledPipeline(scale),
    orders: BASELINE_ORDERS,
    productFilterOptions: PRODUCT_FILTER_OPTIONS,
    paymentFilterOptions: PAYMENT_FILTER_OPTIONS,
    generationFilterOptions: GENERATION_FILTER_OPTIONS
  };
}

export function getOrdersBaseline7d(): {
  id: string;
  product: string;
  clientName: string;
  amount: string;
  paymentStatus: string;
  generationStatus: string;
  createdAt: string;
}[] {
  return BASELINE_ORDERS.map((order) => ({
    id: order.orderId,
    product: order.product,
    clientName: order.clientName,
    amount: order.amount,
    paymentStatus: order.paymentStatus,
    generationStatus: order.generationStatus,
    createdAt: order.createdAt
  }));
}
