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
  const [isPolling, setIsPolling] = useState(false);
  const pollStartedRef = useRef(false);

  const runStatusPoll = useCallback(() => {
    if (getDataSource() === "demo" || !orderId) {
      return;
    }

    setErrorMessage(null);
    setIsPolling(true);
    setPaymentStatus("pending");
    setCanGenerate(false);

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
        setErrorMessage("Оплата ещё не подтверждена. Нажмите «Проверить статус» или вернитесь позже.");
      })
      .catch((error: unknown) => {
        setErrorMessage(getCheckoutErrorMessage(error));
      })
      .finally(() => {
        setIsPolling(false);
      });
  }, [orderId]);

  useEffect(() => {
    if (pollStartedRef.current) {
      return;
    }
    pollStartedRef.current = true;
    runStatusPoll();
  }, [runStatusPoll]);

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

  if (getDataSource() === "demo") {
    return (
      <div className="wireframe-page">
        <ScreenHeader title={getBrandName()} backHref="/flow/confirmation" balanceLabel="₽ 0" />
        <div className="wireframe-content">
          <h1 className="wireframe-page-title">Оплата</h1>
          <p className="wireframe-page-subtitle">Страница оплаты доступна только в API mode.</p>
        </div>
      </div>
    );
  }

  if (!orderId) {
    return (
      <div className="wireframe-page">
        <ScreenHeader title={getBrandName()} backHref="/flow/confirmation" balanceLabel="₽ 0" />
        <div className="wireframe-content">
          <h1 className="wireframe-page-title">Оплата</h1>
          <PageBlock title="Не найден заказ">
            <p className="wireframe-page-subtitle">
              Не удалось определить заказ для проверки оплаты. Вернитесь к подтверждению и начните оплату снова.
            </p>
          </PageBlock>
        </div>
        <FooterActionBar>
          <Link href="/flow/confirmation" className="wireframe-button wireframe-button-primary">
            {copy.flow.backToConfirmationCta}
          </Link>
        </FooterActionBar>
      </div>
    );
  }

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref="/flow/confirmation" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <h1 className="wireframe-page-title">Оплата</h1>
        <p className="wireframe-page-subtitle">{product.title}</p>

        <PageBlock title="Статус">
          {paymentStatus === "pending" && !errorMessage ? (
            <p className="wireframe-page-subtitle">
              {isPolling
                ? "Ожидаем подтверждение оплаты от платёжной системы…"
                : "Оплата ещё не подтверждена. Это может занять несколько секунд после возврата из Robokassa."}
            </p>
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
          <div className="wireframe-stack">
            <button
              type="button"
              className="wireframe-button wireframe-button-primary"
              disabled={isPolling}
              onClick={runStatusPoll}
            >
              {isPolling ? "Проверяем…" : "Проверить статус"}
            </button>
            <Link href="/flow/confirmation" className="wireframe-button wireframe-button-secondary">
              {copy.flow.backToConfirmationCta}
            </Link>
          </div>
        )}
      </FooterActionBar>
    </div>
  );
}
