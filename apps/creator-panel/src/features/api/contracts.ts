import type {
  AudienceSource,
  AudienceStatus,
  AuthProvider,
  ContactMethod,
  CreatorFinanceSummary,
  CreatorMetricSummary,
  CreatorPermission,
  CreatorProfile,
  CreatorRole,
  CreatorSessionStatus,
  DateRangeKey,
  FunnelStepMetric,
  IntegrationStatus,
  PaymentRecord,
  PaymentStatus,
  PayoutRecord,
  PayoutStatus,
  ReadingModeMetric
} from "@/config/types";

export type CreatorProfileDto = Partial<CreatorProfile> & Pick<CreatorProfile, "id" | "displayName" | "brandName" | "appName">;
export type CreatorMetricSummaryDto = Partial<CreatorMetricSummary>;
export type FunnelStepMetricDto = Partial<FunnelStepMetric> & { step: string };
export type AudienceUserDto = Partial<{
  id: string;
  source: AudienceSource;
  telegramUserId: string;
  telegramUsername: string;
  displayName: string;
  contactMethod: ContactMethod;
  firstSeenAt: string;
  lastSeenAt: string;
  lastReadingModeId: string;
  readingsCount: number;
  savedReadingsCount: number;
  paymentCount: number;
  status: AudienceStatus;
}> & { id: string };
export type ReadingModeMetricDto = Partial<ReadingModeMetric> & { modeId: string };
export type PaymentRecordDto = Partial<PaymentRecord> & { id: string };
export type PayoutRecordDto = Partial<PayoutRecord> & { id: string };
export type CreatorFinanceSummaryDto = Partial<CreatorFinanceSummary>;
export type IntegrationStatusDto = Partial<IntegrationStatus>;

export type CreatorSessionDto = Partial<{
  status: CreatorSessionStatus;
  creatorId: string;
  displayName: string;
  email: string;
  role: CreatorRole;
  permissions: CreatorPermission[];
  issuedAt: string;
  expiresAt: string;
  source: AuthProvider;
}>;

export type DateRangeQuery = {
  period?: DateRangeKey;
  from?: string;
  to?: string;
};

export type PaginationQuery = {
  cursor?: string;
  limit?: number;
};

export type AudienceQuery = DateRangeQuery &
  PaginationQuery & {
    source?: AudienceSource | "all";
    status?: AudienceStatus | "all";
    query?: string;
  };

export type FinanceQuery = DateRangeQuery &
  PaginationQuery & {
    paymentStatus?: PaymentStatus | "all";
    payoutStatus?: PayoutStatus | "all";
  };
