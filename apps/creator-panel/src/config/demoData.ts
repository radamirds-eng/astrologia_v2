import type {
  ActivityEvent,
  AudienceUser,
  CreatorFinanceSummary,
  CreatorMetricSummary,
  CreatorProfile,
  FunnelStepMetric,
  IntegrationStatus,
  PaymentRecord,
  PayoutRecord,
  ReadingModeMetric
} from "./types";
import { DEFAULT_TENANT_RUNTIME_CONFIG } from "@astro/api-contracts";

const runtimeConfig = DEFAULT_TENANT_RUNTIME_CONFIG;
const runtimeProducts = runtimeConfig.products;
const productById = Object.fromEntries(runtimeProducts.map((product) => [product.productType, product])) as Record<string, (typeof runtimeProducts)[number]>;

export const creatorProfile: CreatorProfile = {
  id: "creator-demo-1",
  displayName: "Арина Солнцева",
  brandName: runtimeConfig.brand.brandName,
  appName: "Astroguide Mini App",
  telegramBotUsername: "@astro_line_bot",
  miniAppUrl: "https://t.me/astro_line_bot/app",
  activeDesignId: runtimeConfig.design.activeDesignId,
  enabledProductTypes: runtimeProducts.map((product) => product.productType),
  supportContact: "support@astro-line.example",
  createdAt: "2026-05-01T09:00:00.000Z",
  updatedAt: "2026-05-28T14:30:00.000Z"
};

export const metricSummary: CreatorMetricSummary = {
  period: "7d",
  miniAppOpens: 1840,
  readingStarts: 1128,
  readingSubmissions: 906,
  readingReady: 884,
  savedReadings: 341,
  fullReadingClicks: 219,
  paymentStarts: 86,
  paidOrders: 54,
  grossRevenue: 162000,
  creatorBalance: 97200,
  conversionRate: 4.8
};

export const funnelSteps: FunnelStepMetric[] = [
  { step: "bot_started", label: "Bot started", count: 2460, previousStepConversionRate: 100, totalConversionRate: 100 },
  { step: "mini_app_opened", label: "Mini App opened", count: 1840, previousStepConversionRate: 74.8, totalConversionRate: 74.8 },
  { step: "reading_started", label: "Reading started", count: 1128, previousStepConversionRate: 61.3, totalConversionRate: 45.9 },
  { step: "reading_submitted", label: "Reading submitted", count: 906, previousStepConversionRate: 80.3, totalConversionRate: 36.8 },
  { step: "reading_ready", label: "Reading ready", count: 884, previousStepConversionRate: 97.6, totalConversionRate: 35.9 },
  { step: "reading_saved", label: "Reading saved", count: 341, previousStepConversionRate: 38.6, totalConversionRate: 13.9 },
  { step: "full_reading_clicked", label: "Full reading clicked", count: 219, previousStepConversionRate: 64.2, totalConversionRate: 8.9 },
  { step: "payment_started", label: "Payment started", count: 86, previousStepConversionRate: 39.3, totalConversionRate: 3.5 },
  { step: "payment_paid", label: "Payment paid", count: 54, previousStepConversionRate: 62.8, totalConversionRate: 2.2 }
];

export const audienceUsers: AudienceUser[] = [
  {
    id: "aud-001",
    source: "telegram",
    telegramUserId: "10001",
    telegramUsername: "@mila_star",
    displayName: "Мила",
    contactMethod: "telegram",
    firstSeenAt: "2026-05-20T08:21:00.000Z",
    lastSeenAt: "2026-05-29T18:12:00.000Z",
    lastReadingModeId: "low_ticket_money",
    readingsCount: 4,
    savedReadingsCount: 2,
    paymentCount: 1,
    status: "paid"
  },
  {
    id: "aud-002",
    source: "web",
    displayName: "Nikita",
    contactMethod: "email",
    firstSeenAt: "2026-05-21T12:09:00.000Z",
    lastSeenAt: "2026-05-30T09:45:00.000Z",
    lastReadingModeId: "low_ticket_personal_growth",
    readingsCount: 2,
    savedReadingsCount: 1,
    paymentCount: 0,
    status: "saved_reading"
  },
  {
    id: "aud-003",
    source: "telegram",
    telegramUserId: "10003",
    telegramUsername: "@yana_orbit",
    displayName: "Яна",
    contactMethod: "telegram",
    firstSeenAt: "2026-05-22T17:30:00.000Z",
    lastSeenAt: "2026-05-28T22:10:00.000Z",
    lastReadingModeId: "low_ticket_relationships",
    readingsCount: 3,
    savedReadingsCount: 0,
    paymentCount: 0,
    status: "active"
  },
  {
    id: "aud-004",
    source: "unknown",
    displayName: "Guest 204",
    contactMethod: "none",
    firstSeenAt: "2026-05-24T10:03:00.000Z",
    lastSeenAt: "2026-05-24T10:08:00.000Z",
    lastReadingModeId: "free",
    readingsCount: 1,
    savedReadingsCount: 0,
    paymentCount: 0,
    status: "new"
  },
  {
    id: "aud-005",
    source: "web",
    displayName: "Olga",
    contactMethod: "phone",
    firstSeenAt: "2026-05-12T11:44:00.000Z",
    lastSeenAt: "2026-05-18T13:01:00.000Z",
    lastReadingModeId: "main_product",
    readingsCount: 2,
    savedReadingsCount: 0,
    paymentCount: 0,
    status: "inactive"
  },
  {
    id: "aud-006",
    source: "telegram",
    telegramUserId: "10006",
    telegramUsername: "@roman_sky",
    displayName: "Роман",
    contactMethod: "telegram",
    firstSeenAt: "2026-05-25T16:20:00.000Z",
    lastSeenAt: "2026-05-30T07:30:00.000Z",
    lastReadingModeId: "low_ticket_money",
    readingsCount: 5,
    savedReadingsCount: 3,
    paymentCount: 2,
    status: "paid"
  }
];

export const readingModeMetrics: ReadingModeMetric[] = [
  { modeId: "free", titleRu: productById.free.displayTitle, starts: 520, submissions: 488, ready: 481, saved: 144, fullClicks: 78, paidOrders: 0, conversionRate: 92.5 },
  { modeId: "low_ticket_personal_growth", titleRu: productById.low_ticket_personal_growth.displayTitle, starts: 260, submissions: 211, ready: 207, saved: 92, fullClicks: 61, paidOrders: 18, conversionRate: 79.6 },
  { modeId: "low_ticket_money", titleRu: productById.low_ticket_money.displayTitle, starts: 174, submissions: 132, ready: 128, saved: 54, fullClicks: 42, paidOrders: 20, conversionRate: 73.6 },
  { modeId: "low_ticket_relationships", titleRu: productById.low_ticket_relationships.displayTitle, starts: 119, submissions: 88, ready: 85, saved: 31, fullClicks: 24, paidOrders: 10, conversionRate: 71.4 },
  { modeId: "main_product", titleRu: productById.main_product.displayTitle, starts: 55, submissions: 42, ready: 41, saved: 20, fullClicks: 14, paidOrders: 6, conversionRate: 74.5 }
];

export const financeSummary: CreatorFinanceSummary = {
  grossRevenue: 162000,
  platformFee: 32400,
  creatorShare: 129600,
  availableBalance: 97200,
  pendingBalance: 21600,
  paidOut: 10800,
  refunds: 5400,
  currency: "RUB"
};

export const paymentRecords: PaymentRecord[] = [
  { id: "pay-001", userId: "aud-001", readingModeId: "low_ticket_money", amount: 3000, currency: "RUB", status: "paid", provider: "demo-provider", createdAt: "2026-05-29T13:00:00.000Z", paidAt: "2026-05-29T13:01:00.000Z" },
  { id: "pay-002", userId: "aud-006", readingModeId: "low_ticket_personal_growth", amount: 3000, currency: "RUB", status: "processing", provider: "demo-provider", createdAt: "2026-05-30T08:25:00.000Z" },
  { id: "pay-003", userId: "aud-003", readingModeId: "low_ticket_relationships", amount: 3000, currency: "RUB", status: "pending", provider: "demo-provider", createdAt: "2026-05-30T09:02:00.000Z" },
  { id: "pay-004", userId: "aud-002", readingModeId: "main_product", amount: 2400, currency: "RUB", status: "failed", provider: "demo-provider", createdAt: "2026-05-27T19:10:00.000Z" },
  { id: "pay-005", userId: "aud-005", readingModeId: "low_ticket_money", amount: 3000, currency: "RUB", status: "refunded", provider: "demo-provider", createdAt: "2026-05-18T10:40:00.000Z", paidAt: "2026-05-18T10:41:00.000Z", refundedAt: "2026-05-19T08:00:00.000Z" },
  { id: "pay-006", userId: "aud-004", readingModeId: "low_ticket_personal_growth", amount: 3000, currency: "RUB", status: "cancelled", provider: "demo-provider", createdAt: "2026-05-24T10:11:00.000Z" }
];

export const payoutRecords: PayoutRecord[] = [
  { id: "out-001", creatorId: "creator-demo-1", amount: 10800, currency: "RUB", status: "paid", requestedAt: "2026-05-15T09:00:00.000Z", paidAt: "2026-05-16T12:00:00.000Z" },
  { id: "out-002", creatorId: "creator-demo-1", amount: 97200, currency: "RUB", status: "available", requestedAt: "2026-05-30T00:00:00.000Z" },
  { id: "out-003", creatorId: "creator-demo-1", amount: 21600, currency: "RUB", status: "not_available", requestedAt: "2026-05-30T00:00:00.000Z" },
  { id: "out-004", creatorId: "creator-demo-1", amount: 12000, currency: "RUB", status: "requested", requestedAt: "2026-05-29T11:15:00.000Z" },
  { id: "out-005", creatorId: "creator-demo-1", amount: 8000, currency: "RUB", status: "processing", requestedAt: "2026-05-28T14:20:00.000Z" },
  { id: "out-006", creatorId: "creator-demo-1", amount: 5000, currency: "RUB", status: "rejected", requestedAt: "2026-05-20T16:30:00.000Z" }
];

export const integrationStatus: IntegrationStatus = {
  audienceAppUrl: "https://astro-reading-app.example",
  telegramBotUsername: "@astro_line_bot",
  miniAppConfigured: true,
  backendConnected: false,
  webhookConfigured: false,
  paymentsConfigured: false
};

export const latestActivity: ActivityEvent[] = [
  { id: "act-001", title: "Payment demo event", description: "Роман оплатил демо-заказ для разбора Деньги и карьера.", createdAt: "2026-05-30T08:25:00.000Z" },
  { id: "act-002", title: "Reading saved", description: "Nikita сохранил разбор Личность и потенциал.", createdAt: "2026-05-30T07:40:00.000Z" },
  { id: "act-003", title: "Mini App opened", description: "Новый пользователь открыл Mini App из Telegram.", createdAt: "2026-05-29T22:12:00.000Z" },
  { id: "act-004", title: "Full reading clicked", description: "Мила нажала CTA полного разбора.", createdAt: "2026-05-29T18:12:00.000Z" }
];
