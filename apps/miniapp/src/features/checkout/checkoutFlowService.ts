import type { CheckoutStatusResponse } from "@astro/api-contracts";
import { trackEvent } from "@/features/analytics/analyticsClient";
import { createCheckout, fetchCheckoutStatus, generateCheckoutReport } from "@/features/api/checkoutApi";
import { isMiniAppApiError } from "@/features/api/errors";
import {
  clearCheckoutContext,
  getCheckoutContext,
  getDraft,
  getReports,
  saveCheckoutContext,
  saveReports
} from "@/features/miniapp/state";
import type { MiniAppReport } from "@/features/miniapp/types";
import { draftToGenerateRequest } from "@/features/reading/draftToGenerateRequest";
import { generateResponseToReport } from "@/features/reading/generateResponseToReport";

const STATUS_POLL_INTERVAL_MS = 2000;
const STATUS_POLL_MAX_ATTEMPTS = 60;

export function resolveCheckoutOrderId(queryOrderId: string | null): string | null {
  if (queryOrderId?.trim()) {
    return queryOrderId.trim();
  }
  return getCheckoutContext()?.orderId ?? null;
}

export async function startPaidCheckout(): Promise<void> {
  const draft = getDraft();
  const payload = draftToGenerateRequest(draft);
  const checkout = await createCheckout(payload);

  saveCheckoutContext({
    orderId: checkout.orderId,
    paymentId: checkout.paymentId,
    paymentUrl: checkout.paymentUrl,
    productType: draft.product_type
  });

  trackEvent({
    eventName: "payment_started",
    productType: draft.product_type,
    payload: { orderId: checkout.orderId, productType: draft.product_type }
  });

  window.location.assign(checkout.paymentUrl);
}

export async function pollCheckoutUntilPaid(orderId: string): Promise<CheckoutStatusResponse> {
  let lastStatus: CheckoutStatusResponse | null = null;

  for (let attempt = 0; attempt < STATUS_POLL_MAX_ATTEMPTS; attempt += 1) {
    const status = await fetchCheckoutStatus(orderId);
    lastStatus = status;

    if (status.paymentStatus === "paid") {
      trackEvent({
        eventName: "payment_completed",
        productType: getCheckoutContext()?.productType ?? getDraft().product_type,
        payload: { orderId: status.orderId, paymentStatus: status.paymentStatus }
      });
      return status;
    }

    if (status.paymentStatus === "failed") {
      return status;
    }

    await new Promise((resolve) => {
      window.setTimeout(resolve, STATUS_POLL_INTERVAL_MS);
    });
  }

  if (lastStatus) {
    return lastStatus;
  }

  throw new Error("Checkout status polling timed out");
}

export async function completeCheckoutAndGenerate(orderId: string): Promise<MiniAppReport> {
  const draft = getDraft();
  const response = await generateCheckoutReport(orderId);
  const report = generateResponseToReport(response, draft);
  saveReports([report, ...getReports()]);

  trackEvent({
    eventName: "report_generated",
    productType: draft.product_type,
    payload: { generationId: response.generation_id, orderId: response.order_id }
  });

  clearCheckoutContext();
  return report;
}

export function getCheckoutErrorMessage(error: unknown): string {
  if (isMiniAppApiError(error)) {
    if (error.apiError?.error_code === "CHECKOUT_PROVIDER_UNAVAILABLE") {
      return "Оплата временно недоступна. Попробуйте позже или свяжитесь с поддержкой.";
    }
    return error.userMessage;
  }
  return "Не удалось выполнить оплату. Проверьте подключение и попробуйте снова.";
}
