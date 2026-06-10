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
  CreatorSession,
  CreatorSessionStatus,
  DateRangeKey,
  FunnelStepMetric,
  IntegrationStatus,
  PaymentRecord,
  PaymentStatus,
  PayoutRecord,
  PayoutStatus,
  ReadingModeId,
  ReadingModeMetric
} from "@/config/types";
import type {
  AudienceUserDto,
  CreatorFinanceSummaryDto,
  CreatorMetricSummaryDto,
  CreatorProfileDto,
  CreatorSessionDto,
  FunnelStepMetricDto,
  IntegrationStatusDto,
  PaymentRecordDto,
  PayoutRecordDto,
  ReadingModeMetricDto
} from "./contracts";
import { ALL_CREATOR_PERMISSIONS } from "@/features/auth/permissions";

const creatorRoles: CreatorRole[] = ["owner", "manager", "analyst", "support"];
const creatorPermissions: CreatorPermission[] = ALL_CREATOR_PERMISSIONS;
const sessionStatuses: CreatorSessionStatus[] = ["demo", "authenticated", "unauthenticated", "expired", "backend_not_connected"];
const authProviders: AuthProvider[] = ["demo", "backend"];
const readingModeIds: ReadingModeId[] = ["free-start", "personality-code", "money-code", "relationships-code", "compatibility-lite"];
const dateRangeKeys: DateRangeKey[] = ["today", "7d", "30d", "90d"];
const audienceSources: AudienceSource[] = ["web", "telegram", "unknown"];
const contactMethods: ContactMethod[] = ["telegram", "email", "phone", "none"];
const audienceStatuses: AudienceStatus[] = ["new", "active", "saved_reading", "paid", "inactive"];
const paymentStatuses: PaymentStatus[] = ["pending", "processing", "paid", "failed", "refunded", "cancelled"];
const payoutStatuses: PayoutStatus[] = ["not_available", "available", "requested", "processing", "paid", "rejected"];

const numberOrZero = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? value : 0);
const stringOr = (value: unknown, fallback: string) => (typeof value === "string" && value.length > 0 ? value : fallback);
const booleanOrFalse = (value: unknown) => (typeof value === "boolean" ? value : false);
const enumOr = <T extends string>(value: unknown, allowed: readonly T[], fallback: T): T => (typeof value === "string" && allowed.includes(value as T) ? (value as T) : fallback);

export function mapCreatorProfileDto(dto: CreatorProfileDto): CreatorProfile {
  return {
    id: dto.id,
    displayName: dto.displayName,
    brandName: dto.brandName,
    appName: dto.appName,
    telegramBotUsername: dto.telegramBotUsername,
    miniAppUrl: dto.miniAppUrl,
    activeThemeId: stringOr(dto.activeThemeId, "default"),
    enabledReadingModeIds: Array.isArray(dto.enabledReadingModeIds)
      ? dto.enabledReadingModeIds.filter((id): id is ReadingModeId => readingModeIds.includes(id))
      : [],
    supportContact: dto.supportContact,
    createdAt: stringOr(dto.createdAt, new Date(0).toISOString()),
    updatedAt: stringOr(dto.updatedAt, new Date(0).toISOString())
  };
}

export function mapCreatorMetricSummaryDto(dto: CreatorMetricSummaryDto): CreatorMetricSummary {
  return {
    period: enumOr(dto.period, dateRangeKeys, "7d"),
    miniAppOpens: numberOrZero(dto.miniAppOpens),
    readingStarts: numberOrZero(dto.readingStarts),
    readingSubmissions: numberOrZero(dto.readingSubmissions),
    readingReady: numberOrZero(dto.readingReady),
    savedReadings: numberOrZero(dto.savedReadings),
    fullReadingClicks: numberOrZero(dto.fullReadingClicks),
    paymentStarts: numberOrZero(dto.paymentStarts),
    paidOrders: numberOrZero(dto.paidOrders),
    grossRevenue: numberOrZero(dto.grossRevenue),
    creatorBalance: numberOrZero(dto.creatorBalance),
    conversionRate: numberOrZero(dto.conversionRate)
  };
}

export function mapFunnelStepMetricDto(dto: FunnelStepMetricDto): FunnelStepMetric {
  return {
    step: dto.step,
    label: stringOr(dto.label, dto.step),
    count: numberOrZero(dto.count),
    previousStepConversionRate: dto.previousStepConversionRate === undefined ? undefined : numberOrZero(dto.previousStepConversionRate),
    totalConversionRate: dto.totalConversionRate === undefined ? undefined : numberOrZero(dto.totalConversionRate)
  };
}

export function mapAudienceUserDto(dto: AudienceUserDto) {
  return {
    id: dto.id,
    source: enumOr(dto.source, audienceSources, "unknown"),
    telegramUserId: dto.telegramUserId,
    telegramUsername: dto.telegramUsername,
    displayName: dto.displayName,
    contactMethod: enumOr(dto.contactMethod, contactMethods, "none"),
    firstSeenAt: stringOr(dto.firstSeenAt, new Date(0).toISOString()),
    lastSeenAt: stringOr(dto.lastSeenAt, new Date(0).toISOString()),
    lastReadingModeId: enumOr(dto.lastReadingModeId, readingModeIds, "free-start"),
    readingsCount: numberOrZero(dto.readingsCount),
    savedReadingsCount: numberOrZero(dto.savedReadingsCount),
    paymentCount: numberOrZero(dto.paymentCount),
    status: enumOr(dto.status, audienceStatuses, "new")
  };
}

export function mapReadingModeMetricDto(dto: ReadingModeMetricDto): ReadingModeMetric {
  return {
    modeId: enumOr(dto.modeId, readingModeIds, "free-start"),
    titleRu: stringOr(dto.titleRu, dto.modeId),
    starts: numberOrZero(dto.starts),
    submissions: numberOrZero(dto.submissions),
    ready: numberOrZero(dto.ready),
    saved: numberOrZero(dto.saved),
    fullClicks: numberOrZero(dto.fullClicks),
    paidOrders: numberOrZero(dto.paidOrders),
    conversionRate: numberOrZero(dto.conversionRate)
  };
}

export function mapPaymentRecordDto(dto: PaymentRecordDto): PaymentRecord {
  return {
    id: dto.id,
    userId: stringOr(dto.userId, "unknown-user"),
    readingModeId: enumOr(dto.readingModeId, readingModeIds, "free-start"),
    amount: numberOrZero(dto.amount),
    currency: stringOr(dto.currency, "RUB"),
    status: enumOr(dto.status, paymentStatuses, "pending"),
    provider: stringOr(dto.provider, "unknown-provider"),
    createdAt: stringOr(dto.createdAt, new Date(0).toISOString()),
    paidAt: dto.paidAt,
    refundedAt: dto.refundedAt
  };
}

export function mapPayoutRecordDto(dto: PayoutRecordDto): PayoutRecord {
  return {
    id: dto.id,
    creatorId: stringOr(dto.creatorId, "unknown-creator"),
    amount: numberOrZero(dto.amount),
    currency: stringOr(dto.currency, "RUB"),
    status: enumOr(dto.status, payoutStatuses, "not_available"),
    requestedAt: stringOr(dto.requestedAt, new Date(0).toISOString()),
    paidAt: dto.paidAt
  };
}

export function mapCreatorFinanceSummaryDto(dto: CreatorFinanceSummaryDto): CreatorFinanceSummary {
  return {
    grossRevenue: numberOrZero(dto.grossRevenue),
    platformFee: numberOrZero(dto.platformFee),
    creatorShare: numberOrZero(dto.creatorShare),
    availableBalance: numberOrZero(dto.availableBalance),
    pendingBalance: numberOrZero(dto.pendingBalance),
    paidOut: numberOrZero(dto.paidOut),
    refunds: numberOrZero(dto.refunds),
    currency: stringOr(dto.currency, "RUB")
  };
}

export function mapIntegrationStatusDto(dto: IntegrationStatusDto): IntegrationStatus {
  return {
    audienceAppUrl: stringOr(dto.audienceAppUrl, ""),
    telegramBotUsername: stringOr(dto.telegramBotUsername, ""),
    miniAppConfigured: booleanOrFalse(dto.miniAppConfigured),
    backendConnected: booleanOrFalse(dto.backendConnected),
    webhookConfigured: booleanOrFalse(dto.webhookConfigured),
    paymentsConfigured: booleanOrFalse(dto.paymentsConfigured)
  };
}

export function mapCreatorSessionDto(dto: CreatorSessionDto): CreatorSession {
  return {
    status: enumOr(dto.status, sessionStatuses, "unauthenticated"),
    creatorId: dto.creatorId,
    displayName: dto.displayName,
    email: dto.email,
    role: enumOr(dto.role, creatorRoles, "support"),
    permissions: Array.isArray(dto.permissions)
      ? dto.permissions.filter((permission): permission is CreatorPermission => creatorPermissions.includes(permission))
      : [],
    issuedAt: dto.issuedAt,
    expiresAt: dto.expiresAt,
    source: enumOr(dto.source, authProviders, "backend")
  };
}
