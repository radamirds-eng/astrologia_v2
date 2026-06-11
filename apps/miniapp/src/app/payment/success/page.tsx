"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FooterActionBar, PageBlock, ScreenHeader } from "@/components/miniapp/Wireframe";
import { getDataSource } from "@/features/api/config";
import {
  completeCheckoutAndGenerate,
  getCheckoutErrorMessage,
  pollCheckoutUntilPaid,
  resolveCheckoutOrderId
} from "@/features/checkout/checkoutFlowService";
import { getDraft } from "@/features/miniapp/state";
import { getBrandName, getMiniAppCopy, getProductById } from "@/features/miniapp/runtime";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const draft = getDraft();
  const product = getProductById(draft.product_type);
  const copy = getMiniAppCopy();
  const orderId = resolveCheckoutOrderId(searchParams.get("orderId"));
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "paid" | "failed">("pending");
  const [canGenerate, setCanGenerate] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const pollStartedRef = useRef(false);

  useEffect(() => {
    if (getDataSource() === "demo" || !orderId || pollStartedRef.current) {
      return;
    }

    pollStartedRef.current = true;
    void pollCheckoutUntilPaid(orderId)
      .then((status) => {
        if (status.paymentStatus === "paid") {
          setPaymentStatus("paid");
          setCanGenerate(status.canGenerate);
          return;
        }
        if (status.paymentStatus === "failed") {
          setPaymentStatus("failed");
          return;
        }
        setPaymentStatus("pending");
      })
      .catch((error: unknown) => {
        setErrorMessage(getCheckoutErrorMessage(error));
      });
  }, [orderId]);

  const handleGenerate = useCallback(() => {
    if (!orderId) {
      return;
    }

    setErrorMessage(null);
    setIsGenerating(true);

    void completeCheckoutAndGenerate(orderId)
      .then((report) => {
        router.replace(`/reports/result/${report.id}`);
      })
      .catch((error: unknown) => {
        setErrorMessage(getCheckoutErrorMessage(error));
      })
      .finally(() => {
        setIsGenerating(false);
      });
  }, [orderId, router]);

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref="/flow/confirmation" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <h1 className="wireframe-page-title">Оплата</h1>
        <p className="wireframe-page-subtitle">{product.title}</p>

        <PageBlock title="Статус">
          {paymentStatus === "pending" && !errorMessage ? (
            <p className="wireframe-page-subtitle">Ожидаем подтверждение оплаты…</p>
          ) : null}
          {paymentStatus === "paid" ? (
            <p className="wireframe-page-subtitle">Оплата подтверждена. Можно создать разбор.</p>
          ) : null}
          {paymentStatus === "failed" ? (
            <p className="wireframe-page-subtitle">Оплата не прошла. Попробуйте снова.</p>
          ) : null}
          {errorMessage ? <p className="wireframe-page-subtitle">{errorMessage}</p> : null}
        </PageBlock>
      </div>

      <FooterActionBar>
        {canGenerate ? (
          <button
            type="button"
            className="wireframe-button wireframe-button-primary"
            disabled={isGenerating}
            onClick={handleGenerate}
          >
            {isGenerating ? copy.flow.generationLoadingTitle : "Создать разбор"}
          </button>
        ) : (
          <Link href="/flow/confirmation" className="wireframe-button wireframe-button-secondary">
            {copy.flow.backToConfirmationCta}
          </Link>
        )}
      </FooterActionBar>
    </div>
  );
}
