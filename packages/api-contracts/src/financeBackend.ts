export type PaymentProvider = "manual_mock" | "robokassa";

export type PaymentRecordStatus = "pending" | "paid" | "failed" | "cancelled";

export type FinanceLedgerEntryType =
  | "gross_revenue"
  | "platform_fee"
  | "creator_share"
  | "payout_requested"
  | "payout_paid"
  | "refund";

export type PayoutRequestStatus = "requested" | "processing" | "paid" | "rejected";

export type PaymentRecord = {
  id: string;
  tenantId: string;
  orderId: string;
  amount: number;
  currency: string;
  provider: PaymentProvider;
  status: PaymentRecordStatus;
  platformFee: number;
  creatorShare: number;
  createdAt: string;
  paidAt?: string;
  providerInvoiceId?: number;
  paymentUrl?: string;
  providerPayload?: Record<string, string>;
  providerStatus?: string;
};

export type FinanceLedgerEntry = {
  id: string;
  tenantId: string;
  type: FinanceLedgerEntryType;
  amount: number;
  currency: string;
  orderId?: string;
  paymentId?: string;
  payoutRequestId?: string;
  description?: string;
  createdAt: string;
};

export type PayoutRequest = {
  id: string;
  tenantId: string;
  amount: number;
  currency: string;
  status: PayoutRequestStatus;
  note?: string;
  requestedAt: string;
  processedAt?: string;
};

export type CreatorFinanceSummaryResponse = {
  tenantId: string;
  currency: string;
  platformFeeRate: number;
  grossRevenue: number;
  platformFee: number;
  creatorShare: number;
  paidOut: number;
  refunds: number;
  pendingBalance: number;
  availableBalance: number;
};

export type CreatorFinanceTransactionsResponse = {
  items: FinanceLedgerEntry[];
  total: number;
};

export type CreatorPayoutRequestsResponse = {
  items: PayoutRequest[];
  total: number;
};

export type CreateManualPaymentRequest = {
  orderId: string;
};

export type CompleteManualPaymentRequest = {
  paymentId: string;
};

export type PaymentResponse = {
  payment: PaymentRecord;
};

export type CreatePayoutRequestRequest = {
  amount: number;
  note?: string;
};

export type PayoutRequestResponse = {
  payoutRequest: PayoutRequest;
};

export type CreateRobokassaPaymentRequest = {
  orderId: string;
};

export type CreateRobokassaPaymentResponse = {
  paymentId: string;
  orderId: string;
  provider: "robokassa";
  paymentUrl: string;
  method: "GET";
  invId: number;
  expiresAt?: string | null;
};

export type RobokassaCallbackResponse = {
  ok: boolean;
  invId: string;
};
