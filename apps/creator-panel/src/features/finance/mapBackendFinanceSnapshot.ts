import type {
  CreatorFinanceSummaryResponse,
  FinanceLedgerEntry,
  PayoutRequest,
} from "@astro/api-contracts";
import type { DateRangeKey } from "@/config/types";
import { dateRanges } from "@/config/dateRanges";
import {
  fetchCreatorFinanceSummary,
  fetchCreatorFinanceTransactions,
  fetchCreatorPayoutRequests,
} from "@/features/api/financeApi";
import type {
  FinanceCommission,
  FinanceMockSnapshot,
  FinancePayoutHistoryItem,
  FinanceProductRevenueRow,
  FinanceTransactionRow,
} from "@/features/tenant/mockFinanceData";

function formatCount(value: number) {
  return value.toLocaleString("ru-RU");
}

function formatCurrency(value: number) {
  return `${formatCount(value)} ₽`;
}

function formatSignedCurrency(value: number) {
  const absolute = formatCurrency(Math.abs(value));
  if (value > 0) {
    return `+${absolute}`;
  }
  if (value < 0) {
    return `−${absolute}`;
  }
  return absolute;
}

function mapLedgerTypeToTransactionType(
  type: FinanceLedgerEntry["type"]
): FinanceTransactionRow["type"] {
  if (type === "gross_revenue") {
    return "payment";
  }
  if (type === "platform_fee") {
    return "commission";
  }
  if (type === "refund") {
    return "refund";
  }
  if (type === "payout_requested" || type === "payout_paid") {
    return "payout";
  }
  return "payment";
}

function mapLedgerStatus(type: FinanceLedgerEntry["type"]): FinanceTransactionRow["status"] {
  if (type === "payout_requested") {
    return "pending";
  }
  if (type === "refund") {
    return "refunded";
  }
  if (type === "payout_paid") {
    return "processed";
  }
  return "paid";
}

function mapTransactions(entries: FinanceLedgerEntry[]): FinanceTransactionRow[] {
  return entries.map((entry) => ({
    id: entry.id,
    date: entry.createdAt.slice(0, 10),
    type: mapLedgerTypeToTransactionType(entry.type),
    description: entry.description ?? entry.type,
    orderId: entry.orderId ?? entry.payoutRequestId ?? "—",
    amount: formatSignedCurrency(entry.amount),
    status: mapLedgerStatus(entry.type),
  }));
}

function mapPayoutHistory(items: PayoutRequest[]): FinancePayoutHistoryItem[] {
  return items.map((item) => ({
    id: item.id,
    date: item.requestedAt.slice(0, 10),
    amount: formatCurrency(item.amount),
    status: item.status,
    note: item.note ?? "Запрос выплаты через backend MVP."
  }));
}

function buildProductRevenuePlaceholder(): FinanceProductRevenueRow[] {
  return [
    {
      product: "Разбивка по продуктам",
      paidOrders: 0,
      revenue: "—",
      averageCheck: "—",
      share: "—"
    }
  ];
}

function buildCommission(summary: CreatorFinanceSummaryResponse): FinanceCommission {
  return {
    platformFeePercent: Math.round(summary.platformFeeRate * 1000) / 10,
    grossRevenue: formatCurrency(summary.grossRevenue),
    platformCommission: formatCurrency(summary.platformFee),
    creatorShare: formatCurrency(summary.creatorShare)
  };
}

export async function mapBackendFinanceSnapshot(period: DateRangeKey): Promise<FinanceMockSnapshot> {
  const periodLabel = dateRanges.find((range) => range.key === period)?.labelRu ?? period;
  const helper = `Backend · ${periodLabel}`;

  const [summary, transactions, payouts] = await Promise.all([
    fetchCreatorFinanceSummary(),
    fetchCreatorFinanceTransactions(),
    fetchCreatorPayoutRequests(),
  ]);

  const paidOrders = transactions.items.filter((entry) => entry.type === "gross_revenue").length;
  const averageCheck =
    paidOrders > 0 ? Math.round(summary.grossRevenue / paidOrders) : 0;

  return {
    periodLabel,
    summaryCards: [
      { label: "Выручка", value: formatCurrency(summary.grossRevenue), helper },
      { label: "Оплаченные разборы", value: formatCount(paidOrders), helper },
      { label: "Средний чек", value: paidOrders > 0 ? formatCurrency(averageCheck) : "—", helper },
      { label: "Комиссия платформы", value: formatCurrency(summary.platformFee), helper },
      { label: "Баланс к выплате", value: formatCurrency(summary.availableBalance), helper },
      { label: "Ожидает выплаты", value: formatCurrency(summary.pendingBalance), helper },
      { label: "Выплачено", value: formatCurrency(summary.paidOut), helper },
      { label: "Возвраты", value: formatCurrency(summary.refunds), helper },
    ],
    balanceBreakdown: [
      {
        id: "gross",
        label: "Валовая выручка",
        value: formatCurrency(summary.grossRevenue),
        tone: "positive",
      },
      {
        id: "commission",
        label: "Минус комиссия платформы",
        value: `−${formatCurrency(summary.platformFee)}`,
        tone: "negative",
      },
      {
        id: "refunds",
        label: "Минус возвраты",
        value: `−${formatCurrency(summary.refunds)}`,
        tone: "negative",
      },
      {
        id: "paid_out",
        label: "Уже выплачено",
        value: `−${formatCurrency(summary.paidOut)}`,
        tone: "negative",
      },
      {
        id: "available",
        label: "Доступно к выплате",
        value: formatCurrency(summary.availableBalance),
        tone: "positive",
      },
      {
        id: "pending",
        label: "Ожидает подтверждения",
        value: formatCurrency(summary.pendingBalance),
        tone: "neutral",
      },
    ],
    commission: buildCommission(summary),
    payoutStatus: {
      currentStatus:
        summary.availableBalance > 0 ? "Доступен баланс для выплаты" : "Нет доступного баланса",
      pilotNote:
        "Manual payout MVP. Создание запроса: POST /api/creator/finance/payout-requests. Реальные выплаты — позже.",
      futureStates: [
        { id: "available", label: "available" },
        { id: "requested", label: "requested" },
        { id: "processing", label: "processing" },
        { id: "paid", label: "paid" },
        { id: "rejected", label: "rejected" },
      ],
    },
    transactions: mapTransactions(transactions.items),
    productRevenue: buildProductRevenuePlaceholder(),
    payoutHistory: mapPayoutHistory(payouts.items),
  };
}

export function buildEmptyApiFinanceSnapshot(period: DateRangeKey): FinanceMockSnapshot {
  const periodLabel = dateRanges.find((range) => range.key === period)?.labelRu ?? period;
  const helper = `Backend · ${periodLabel}`;

  return {
    periodLabel,
    summaryCards: [
      { label: "Выручка", value: "0 ₽", helper },
      { label: "Оплаченные разборы", value: "0", helper },
      { label: "Средний чек", value: "—", helper },
      { label: "Комиссия платформы", value: "0 ₽", helper },
      { label: "Баланс к выплате", value: "0 ₽", helper },
      { label: "Ожидает выплаты", value: "0 ₽", helper },
      { label: "Выплачено", value: "0 ₽", helper },
      { label: "Возвраты", value: "0 ₽", helper },
    ],
    balanceBreakdown: [
      { id: "gross", label: "Валовая выручка", value: "0 ₽", tone: "positive" },
      { id: "commission", label: "Минус комиссия платформы", value: "−0 ₽", tone: "negative" },
      { id: "refunds", label: "Минус возвраты", value: "−0 ₽", tone: "negative" },
      { id: "paid_out", label: "Уже выплачено", value: "−0 ₽", tone: "negative" },
      { id: "available", label: "Доступно к выплате", value: "0 ₽", tone: "positive" },
      { id: "pending", label: "Ожидает подтверждения", value: "0 ₽", tone: "neutral" },
    ],
    commission: {
      platformFeePercent: 20,
      grossRevenue: "0 ₽",
      platformCommission: "0 ₽",
      creatorShare: "0 ₽",
    },
    payoutStatus: {
      currentStatus: "Нет финансовых операций",
      pilotNote: "Нет финансовых операций. Завершите manual payment для заказа.",
      futureStates: [
        { id: "available", label: "available" },
        { id: "requested", label: "requested" },
        { id: "processing", label: "processing" },
        { id: "paid", label: "paid" },
        { id: "rejected", label: "rejected" },
      ],
    },
    transactions: [],
    productRevenue: [],
    payoutHistory: [],
  };
}
