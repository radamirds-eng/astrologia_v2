import type { DateRangeKey } from "@/config/types";
import { dateRanges } from "@/config/dateRanges";

export type FinanceKpi = {
  label: string;
  value: string;
  helper: string;
};

export type FinanceBalanceLine = {
  id: string;
  label: string;
  value: string;
  tone?: "positive" | "negative" | "neutral";
};

export type FinanceCommission = {
  platformFeePercent: number;
  grossRevenue: string;
  platformCommission: string;
  creatorShare: string;
};

export type FinancePayoutStatusInfo = {
  currentStatus: string;
  pilotNote: string;
  futureStates: { id: string; label: string }[];
};

export type FinanceTransactionRow = {
  id: string;
  date: string;
  type: "payment" | "commission" | "refund" | "payout";
  description: string;
  orderId: string;
  amount: string;
  status: "paid" | "pending" | "processed" | "refunded" | "demo";
};

export type FinanceProductRevenueRow = {
  product: string;
  paidOrders: number;
  revenue: string;
  averageCheck: string;
  share: string;
};

export type FinancePayoutHistoryItem = {
  id: string;
  date: string;
  amount: string;
  status: string;
  note: string;
};

export type FinanceMockSnapshot = {
  periodLabel: string;
  summaryCards: FinanceKpi[];
  balanceBreakdown: FinanceBalanceLine[];
  commission: FinanceCommission;
  payoutStatus: FinancePayoutStatusInfo;
  transactions: FinanceTransactionRow[];
  productRevenue: FinanceProductRevenueRow[];
  payoutHistory: FinancePayoutHistoryItem[];
};

export type FinanceSummaryLegacy = {
  totalRevenue: string;
  platformCommission: string;
  creatorBalance: string;
  pendingPayout: string;
  currency: string;
};

export type FinanceTransactionLegacy = {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: string;
  type: "payment" | "payout" | "commission";
};

const PERIOD_SCALE: Record<DateRangeKey, number> = {
  today: 0.08,
  "7d": 1,
  "30d": 3.2,
  "90d": 7.5
};

const PLATFORM_FEE_PERCENT = 15;

function scaleCount(value: number, scale: number) {
  return Math.max(0, Math.round(value * scale));
}

function formatCount(value: number) {
  return value.toLocaleString("ru-RU");
}

function formatCurrency(value: number) {
  return `${formatCount(value)} ₽`;
}

function formatPercent(value: number) {
  return `${value.toLocaleString("ru-RU", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

function buildScaledFinanceTotals(scale: number) {
  const grossRevenue = scaleCount(84700, scale);
  const platformCommission = Math.round(grossRevenue * (PLATFORM_FEE_PERCENT / 100));
  const refunds = scaleCount(2490, scale);
  const paidOut = scaleCount(15000, scale);
  const pendingConfirmation = scaleCount(13575, scale);
  const paidOrders = scaleCount(31, scale);
  const availableToPayout = Math.max(0, grossRevenue - platformCommission - refunds - paidOut - pendingConfirmation);
  const averageCheck = paidOrders > 0 ? Math.round(grossRevenue / paidOrders) : 0;

  return {
    grossRevenue,
    platformCommission,
    refunds,
    paidOut,
    pendingConfirmation,
    paidOrders,
    availableToPayout,
    averageCheck
  };
}

function buildTransactions(scale: number): FinanceTransactionRow[] {
  void scale;

  return [
    {
      id: "txn-001",
      date: "2026-06-09",
      type: "payment",
      description: "Оплата — Анна",
      orderId: "ord-1042",
      amount: "+2 990 ₽",
      status: "paid"
    },
    {
      id: "txn-002",
      date: "2026-06-08",
      type: "payment",
      description: "Оплата — Мария",
      orderId: "ord-1041",
      amount: "+4 490 ₽",
      status: "paid"
    },
    {
      id: "txn-003",
      date: "2026-06-07",
      type: "commission",
      description: "Комиссия платформы",
      orderId: "ord-1041",
      amount: "-673 ₽",
      status: "processed"
    },
    {
      id: "txn-004",
      date: "2026-06-06",
      type: "refund",
      description: "Возврат — Демо-клиент",
      orderId: "ord-1038",
      amount: "-2 490 ₽",
      status: "refunded"
    },
    {
      id: "txn-005",
      date: "2026-06-05",
      type: "payout",
      description: "Выплата (демо)",
      orderId: "payout-001",
      amount: "-15 000 ₽",
      status: "pending"
    },
    {
      id: "txn-006",
      date: "2026-06-04",
      type: "payment",
      description: "Оплата — Екатерина",
      orderId: "ord-1040",
      amount: "+2 490 ₽",
      status: "paid"
    },
    {
      id: "txn-007",
      date: "2026-06-03",
      type: "payment",
      description: "Оплата — Ольга",
      orderId: "ord-1039",
      amount: "+2 990 ₽",
      status: "paid"
    },
    {
      id: "txn-008",
      date: "2026-06-02",
      type: "payout",
      description: "Manual payout в пилоте",
      orderId: "payout-demo",
      amount: "-8 000 ₽",
      status: "demo"
    }
  ];
}

function buildProductRevenue(scale: number): FinanceProductRevenueRow[] {
  const rows = [
    { product: "Бесплатный разбор", paidOrders: 0, revenue: 0 },
    { product: "Личность и потенциал", paidOrders: 8, revenue: 19920 },
    { product: "Деньги и карьера", paidOrders: 4, revenue: 12910 },
    { product: "Отношения", paidOrders: 3, revenue: 7470 },
    { product: "Полный персональный разбор", paidOrders: 16, revenue: 44400 }
  ];

  const totalRevenue = rows.reduce((sum, row) => sum + row.revenue, 0);

  return rows.map((row) => {
    const paidOrders = scaleCount(row.paidOrders, scale);
    const revenue = scaleCount(row.revenue, scale);
    const averageCheck = paidOrders > 0 ? Math.round(revenue / paidOrders) : 0;
    const share = totalRevenue > 0 ? (row.revenue / totalRevenue) * 100 : 0;

    return {
      product: row.product,
      paidOrders,
      revenue: formatCurrency(revenue),
      averageCheck: paidOrders > 0 ? formatCurrency(averageCheck) : "—",
      share: formatPercent(share)
    };
  });
}

function buildPayoutHistory(): FinancePayoutHistoryItem[] {
  return [
    {
      id: "payout-001",
      date: "2026-06-05",
      amount: "15 000 ₽",
      status: "requested",
      note: "Демо-запись. Backend payout ledger будет подключён позже."
    }
  ];
}

export function getFinanceMockSnapshot(period: DateRangeKey): FinanceMockSnapshot {
  const scale = PERIOD_SCALE[period];
  const periodLabel = dateRanges.find((range) => range.key === period)?.labelRu ?? period;
  const totals = buildScaledFinanceTotals(scale);
  const helper = `Демо · ${periodLabel}`;

  return {
    periodLabel,
    summaryCards: [
      { label: "Демо-выручка", value: formatCurrency(totals.grossRevenue), helper },
      { label: "Оплаченные разборы", value: formatCount(totals.paidOrders), helper },
      { label: "Средний чек", value: formatCurrency(totals.averageCheck), helper },
      { label: "Комиссия платформы", value: formatCurrency(totals.platformCommission), helper },
      { label: "Баланс к выплате", value: formatCurrency(totals.availableToPayout), helper },
      { label: "Ожидает выплаты", value: formatCurrency(totals.pendingConfirmation), helper },
      { label: "Выплачено", value: formatCurrency(totals.paidOut), helper },
      { label: "Возвраты", value: formatCurrency(totals.refunds), helper }
    ],
    balanceBreakdown: [
      { id: "gross", label: "Валовая выручка", value: formatCurrency(totals.grossRevenue), tone: "positive" },
      {
        id: "commission",
        label: "Минус комиссия платформы",
        value: `−${formatCurrency(totals.platformCommission)}`,
        tone: "negative"
      },
      { id: "refunds", label: "Минус возвраты", value: `−${formatCurrency(totals.refunds)}`, tone: "negative" },
      { id: "paid_out", label: "Уже выплачено", value: `−${formatCurrency(totals.paidOut)}`, tone: "negative" },
      {
        id: "available",
        label: "Доступно к выплате",
        value: formatCurrency(totals.availableToPayout),
        tone: "positive"
      },
      {
        id: "pending",
        label: "Ожидает подтверждения",
        value: formatCurrency(totals.pendingConfirmation),
        tone: "neutral"
      }
    ],
    commission: {
      platformFeePercent: PLATFORM_FEE_PERCENT,
      grossRevenue: formatCurrency(totals.grossRevenue),
      platformCommission: formatCurrency(totals.platformCommission),
      creatorShare: formatCurrency(totals.grossRevenue - totals.platformCommission)
    },
    payoutStatus: {
      currentStatus: "Выплаты не подключены",
      pilotNote: "Manual payout в пилоте. Автоматические выплаты будут позже.",
      futureStates: [
        { id: "available", label: "available" },
        { id: "requested", label: "requested" },
        { id: "processing", label: "processing" },
        { id: "paid", label: "paid" },
        { id: "rejected", label: "rejected" }
      ]
    },
    transactions: buildTransactions(scale),
    productRevenue: buildProductRevenue(scale),
    payoutHistory: buildPayoutHistory()
  };
}

export function getFinanceBaseline7d(): {
  summaryLegacy: FinanceSummaryLegacy;
  transactionsLegacy: FinanceTransactionLegacy[];
} {
  const snapshot = getFinanceMockSnapshot("7d");
  const totals = buildScaledFinanceTotals(1);

  return {
    summaryLegacy: {
      totalRevenue: formatCurrency(totals.grossRevenue),
      platformCommission: formatCurrency(totals.platformCommission),
      creatorBalance: formatCurrency(totals.availableToPayout),
      pendingPayout: formatCurrency(totals.pendingConfirmation),
      currency: "RUB"
    },
    transactionsLegacy: snapshot.transactions
      .filter((txn) => txn.type === "payment" || txn.type === "payout" || txn.type === "commission")
      .slice(0, 5)
      .map((txn) => ({
        id: txn.id,
        date: txn.date,
        description: txn.description,
        amount: txn.amount,
        status: txn.status,
        type: txn.type as "payment" | "payout" | "commission"
      }))
  };
}
