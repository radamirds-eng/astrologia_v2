import type { GenerateRequest, GenerateResponse } from "./generation";
import type { OrderGenerationStatus, OrderPaymentStatus } from "./ordersBackend";

export type CheckoutCreateRequest = GenerateRequest;

export type CheckoutCreateResponse = {
  orderId: string;
  paymentId: string;
  paymentUrl: string;
  productType: string;
  provider: "robokassa";
};

export type CheckoutStatusResponse = {
  orderId: string;
  paymentStatus: OrderPaymentStatus;
  generationStatus: OrderGenerationStatus;
  canGenerate: boolean;
  generationId?: string;
};

export type CheckoutGenerateResponse = GenerateResponse & {
  order_id: string;
};
