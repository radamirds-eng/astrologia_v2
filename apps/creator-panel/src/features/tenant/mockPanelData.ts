export type OverviewMetric = {
  label: string;
  value: string;
  helper?: string;
};

export type FunnelStep = {
  step: string;
  label: string;
  count: number;
  previousStepConversionRate: number;
  totalConversionRate: number;
};

export type ProductPerformanceRow = {
  product: string;
  views: number;
  starts: number;
  conversions: number;
  revenue: string;
};

export type TrafficSourceRow = {
  source: string;
  visits: number;
  share: string;
};

export type FinanceSummary = {
  totalRevenue: string;
  platformCommission: string;
  creatorBalance: string;
  pendingPayout: string;
  currency: string;
};

export type FinanceTransaction = {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: string;
  type: "payment" | "payout" | "commission";
};

export type OrderRow = {
  id: string;
  product: string;
  clientName: string;
  amount: string;
  paymentStatus: string;
  generationStatus: string;
  createdAt: string;
};

export const overviewDemoMetrics: OverviewMetric[] = [
  { label: "Визиты", value: "1 248", helper: "Демо" },
  { label: "Просмотры продуктов", value: "386", helper: "Демо" },
  { label: "Начала формы", value: "92", helper: "Демо" },
  { label: "Отправки формы", value: "64", helper: "Демо" },
  { label: "Отчёты сгенерированы", value: "31", helper: "Демо" },
  { label: "Демо-выручка", value: "84 700 ₽", helper: "Демо" }
];

export const analyticsHeadlineMetrics: OverviewMetric[] = [
  { label: "Визиты", value: "1 248" },
  { label: "Конверсия в оплату", value: "2,5%" },
  { label: "Средний чек", value: "2 730 ₽" },
  { label: "Активных продуктов", value: "3" }
];

export const analyticsFunnelSteps: FunnelStep[] = [
  { step: "visit", label: "Визит Mini App", count: 1248, previousStepConversionRate: 100, totalConversionRate: 100 },
  { step: "product_view", label: "Просмотр продукта", count: 386, previousStepConversionRate: 30.9, totalConversionRate: 30.9 },
  { step: "form_start", label: "Начало формы", count: 92, previousStepConversionRate: 23.8, totalConversionRate: 7.4 },
  { step: "form_submit", label: "Отправка формы", count: 64, previousStepConversionRate: 69.6, totalConversionRate: 5.1 },
  { step: "payment", label: "Оплата", count: 31, previousStepConversionRate: 48.4, totalConversionRate: 2.5 }
];

export const analyticsProductPerformance: ProductPerformanceRow[] = [
  { product: "Основной продукт", views: 214, starts: 58, conversions: 19, revenue: "51 870 ₽" },
  { product: "Личностный разбор", views: 102, starts: 24, conversions: 8, revenue: "19 920 ₽" },
  { product: "Финансовый разбор", views: 70, starts: 10, conversions: 4, revenue: "12 910 ₽" }
];

export const analyticsTrafficSources: TrafficSourceRow[] = [
  { source: "Telegram", visits: 892, share: "71,5%" },
  { source: "Прямой переход", visits: 214, share: "17,1%" },
  { source: "Реферальная ссылка", visits: 142, share: "11,4%" }
];

export const financeSummary: FinanceSummary = {
  totalRevenue: "84 700 ₽",
  platformCommission: "12 705 ₽",
  creatorBalance: "58 420 ₽",
  pendingPayout: "13 575 ₽",
  currency: "RUB"
};

export const financeTransactions: FinanceTransaction[] = [
  { id: "txn-001", date: "2026-06-09", description: "Оплата — Анна", amount: "+2 990 ₽", status: "paid", type: "payment" },
  { id: "txn-002", date: "2026-06-08", description: "Оплата — Мария", amount: "+4 490 ₽", status: "paid", type: "payment" },
  { id: "txn-003", date: "2026-06-07", description: "Комиссия платформы", amount: "-673 ₽", status: "processed", type: "commission" },
  { id: "txn-004", date: "2026-06-05", description: "Выплата (демо)", amount: "-15 000 ₽", status: "pending", type: "payout" },
  { id: "txn-005", date: "2026-06-04", description: "Оплата — Екатерина", amount: "+2 490 ₽", status: "paid", type: "payment" }
];

export const ordersList: OrderRow[] = [
  {
    id: "ord-1042",
    product: "Основной продукт",
    clientName: "Анна",
    amount: "2 990 ₽",
    paymentStatus: "Оплачен",
    generationStatus: "Готов",
    createdAt: "2026-06-09T14:22:00"
  },
  {
    id: "ord-1041",
    product: "Личностный разбор",
    clientName: "Мария",
    amount: "4 490 ₽",
    paymentStatus: "Оплачен",
    generationStatus: "Генерация",
    createdAt: "2026-06-08T11:05:00"
  },
  {
    id: "ord-1040",
    product: "Финансовый разбор",
    clientName: "Екатерина",
    amount: "2 490 ₽",
    paymentStatus: "Ожидает",
    generationStatus: "Ожидает оплаты",
    createdAt: "2026-06-07T18:40:00"
  },
  {
    id: "ord-1039",
    product: "Основной продукт",
    clientName: "Ольга",
    amount: "2 990 ₽",
    paymentStatus: "Оплачен",
    generationStatus: "Готов",
    createdAt: "2026-06-06T09:15:00"
  },
  {
    id: "ord-1038",
    product: "Личностный разбор",
    clientName: "Демо-клиент",
    amount: "2 490 ₽",
    paymentStatus: "Отменён",
    generationStatus: "—",
    createdAt: "2026-06-05T16:30:00"
  }
];

export const previewScreenRoutes = [
  { label: "Главная", path: "/" },
  { label: "Каталог отчётов", path: "/reports" },
  { label: "Основной продукт", path: "/reports/main_product" },
  { label: "Шаг 1 (дата рождения)", path: "/flow/birth-step-1" },
  { label: "Результат отчёта", path: "/reports/result/report-1" },
  { label: "Профиль", path: "/profile" },
  { label: "Баланс", path: "/profile/balance" }
] as const;
