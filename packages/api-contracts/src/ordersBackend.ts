import type { GenerateRequest } from "./generation";

export type OrderPaymentStatus =
  | "free"
  | "pending_payment"
  | "paid"
  | "failed"
  | "refunded"
  | "manual";

export type OrderGenerationStatus = "pending" | "generating" | "completed" | "failed";

export type OrderDeliveryStatus = "not_started" | "ready" | "delivered" | "failed";

export type CreatorOrderStatus = "new" | "in_progress" | "completed" | "failed";

export type CreatorOrderPeriod = "today" | "7d" | "30d" | "90d";

export type CreatorOrderClient = {
  name?: string;
  email?: string;
  phone?: string;
  telegramUsername?: string;
};

export type CreatorOrderReport = {
  generationId: string;
  reportId?: string;
  productType: string;
  title?: string;
  generatedAt?: string;
};

export type CreatorOrderRecord = {
  id: string;
  tenantId: string;
  productType: string;
  status: CreatorOrderStatus;
  paymentStatus: OrderPaymentStatus;
  generationStatus: OrderGenerationStatus;
  deliveryStatus: OrderDeliveryStatus;
  client: CreatorOrderClient;
  report: CreatorOrderReport;
  amount: number;
  currency: string;
  source: "miniapp" | "creator-panel" | "backend";
  createdAt: string;
  updatedAt: string;
  checkoutPayload?: GenerateRequest;
};

export type CreatorOrdersListResponse = {
  items: CreatorOrderRecord[];
  total: number;
};

export type CreatorOrderDetailResponse = {
  order: CreatorOrderRecord;
};

export type CreatorReportRecord = {
  reportId: string;
  orderId: string;
  tenantId: string;
  generationId: string;
  productType: string;
  title?: string;
  clientName?: string;
  generatedAt?: string;
  paymentStatus: OrderPaymentStatus;
  deliveryStatus: OrderDeliveryStatus;
};

export type CreatorReportsListResponse = {
  items: CreatorReportRecord[];
  total: number;
};

export type CreatorReportDetailResponse = {
  report: CreatorReportRecord;
  order: CreatorOrderRecord;
};
