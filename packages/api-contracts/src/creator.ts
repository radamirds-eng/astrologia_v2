import type { CreatorId, ReadingModeId, TenantId } from "./shared";

export type CreatorProfile = {
  creatorId: CreatorId;
  tenantId: TenantId;
  displayName: string;
  email?: string;
  telegramUsername?: string;
  locale?: string;
};

export type DashboardSummary = {
  tenantId: TenantId;
  totalUsers: number;
  activeUsers: number;
  readingsStarted: number;
  readingsCompleted: number;
  savedReadings: number;
  periodStart: string;
  periodEnd: string;
};

export type FunnelStep = {
  stepId: string;
  label: string;
  count: number;
  conversionRate?: number;
};

export type AudienceUser = {
  endUserId: string;
  firstSeenAt: string;
  lastSeenAt: string;
  readingsCount: number;
  savedReadingsCount: number;
  source: "telegram" | "web" | "unknown";
};

export type FinanceSummary = {
  tenantId: TenantId;
  balanceCents: number;
  pendingPayoutCents: number;
  totalRevenueCents: number;
  currency: string;
  lastUpdatedAt: string;
};

export type IntegrationStatus = {
  tenantId: TenantId;
  telegramBotConnected: boolean;
  miniappUrl?: string;
  webhookConfigured: boolean;
  paymentProviderConnected: boolean;
  lastSyncAt?: string;
};

export type ReadingModePerformance = {
  modeId: ReadingModeId;
  started: number;
  completed: number;
  conversionRate?: number;
};
