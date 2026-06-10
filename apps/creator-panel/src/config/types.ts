export type DateRangeKey = "today" | "7d" | "30d" | "90d";
export type PaymentStatus = "pending" | "processing" | "paid" | "failed" | "refunded" | "cancelled";
export type PayoutStatus = "not_available" | "available" | "requested" | "processing" | "paid" | "rejected";
export type ReadingModeId = "free-start" | "personality-code" | "money-code" | "relationships-code" | "compatibility-lite";
export type AudienceSource = "web" | "telegram" | "unknown";
export type ContactMethod = "telegram" | "email" | "phone" | "none";
export type AudienceStatus = "new" | "active" | "saved_reading" | "paid" | "inactive";

export type CreatorProfile = {
  id: string;
  displayName: string;
  brandName: string;
  appName: string;
  telegramBotUsername?: string;
  miniAppUrl?: string;
  activeThemeId: string;
  enabledReadingModeIds: ReadingModeId[];
  supportContact?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreatorMetricSummary = {
  period: DateRangeKey;
  miniAppOpens: number;
  readingStarts: number;
  readingSubmissions: number;
  readingReady: number;
  savedReadings: number;
  fullReadingClicks: number;
  paymentStarts: number;
  paidOrders: number;
  grossRevenue: number;
  creatorBalance: number;
  conversionRate: number;
};

export type FunnelStepMetric = {
  step: string;
  label: string;
  count: number;
  previousStepConversionRate?: number;
  totalConversionRate?: number;
};

export type AudienceUser = {
  id: string;
  source: AudienceSource;
  telegramUserId?: string;
  telegramUsername?: string;
  displayName?: string;
  contactMethod: ContactMethod;
  firstSeenAt: string;
  lastSeenAt: string;
  lastReadingModeId?: ReadingModeId;
  readingsCount: number;
  savedReadingsCount: number;
  paymentCount: number;
  status: AudienceStatus;
};

export type ReadingModeMetric = {
  modeId: ReadingModeId;
  titleRu: string;
  starts: number;
  submissions: number;
  ready: number;
  saved: number;
  fullClicks: number;
  paidOrders: number;
  conversionRate: number;
};

export type PaymentRecord = {
  id: string;
  userId: string;
  readingModeId: ReadingModeId;
  amount: number;
  currency: string;
  status: PaymentStatus;
  provider: string;
  createdAt: string;
  paidAt?: string;
  refundedAt?: string;
};

export type PayoutRecord = {
  id: string;
  creatorId: string;
  amount: number;
  currency: string;
  status: PayoutStatus;
  requestedAt: string;
  paidAt?: string;
};

export type CreatorFinanceSummary = {
  grossRevenue: number;
  platformFee: number;
  creatorShare: number;
  availableBalance: number;
  pendingBalance: number;
  paidOut: number;
  refunds: number;
  currency: string;
};

export type IntegrationStatus = {
  audienceAppUrl: string;
  telegramBotUsername: string;
  miniAppConfigured: boolean;
  backendConnected: boolean;
  webhookConfigured: boolean;
  paymentsConfigured: boolean;
};

export type ActivityEvent = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
};

export type CreatorRole = "owner" | "manager" | "analyst" | "support";

export type CreatorPermission =
  | "view_overview"
  | "view_analytics"
  | "view_audience"
  | "view_readings"
  | "view_finance"
  | "manage_settings"
  | "manage_integration";

export type CreatorSessionStatus = "demo" | "authenticated" | "unauthenticated" | "expired" | "backend_not_connected";

export type AuthProvider = "demo" | "backend";

export type CreatorSession = {
  status: CreatorSessionStatus;
  creatorId?: string;
  displayName?: string;
  email?: string;
  role: CreatorRole;
  permissions: CreatorPermission[];
  issuedAt?: string;
  expiresAt?: string;
  source: AuthProvider;
};
