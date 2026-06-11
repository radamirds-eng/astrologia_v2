"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { FooterActionBar, PageBlock, ScreenHeader } from "@/components/miniapp/Wireframe";
import { trackEvent } from "@/features/analytics/analyticsClient";
import { getDataSource } from "@/features/api/config";
import { isMiniAppApiError } from "@/features/api/errors";
import {
  getCheckoutErrorMessage,
  startPaidCheckout
} from "@/features/checkout/checkoutFlowService";
import { getDraft } from "@/features/miniapp/state";
import {
  getBrandName,
  getConfirmationCtaLabel,
  getMiniAppCopy,
  getProductById
} from "@/features/miniapp/runtime";

export default function ConfirmationPage() {
  const router = useRouter();
  const draft = getDraft();
  const product = getProductById(draft.product_type);
  const copy = getMiniAppCopy();
  const ctaLabel = getConfirmationCtaLabel(product);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const usePaidCheckout = getDataSource() === "api" && !product.isFree;

  const handleContinue = useCallback(() => {
    if (isSubmitting) {
      return;
    }

    trackEvent({ eventName: "form_submit", productType: draft.product_type });

    if (!usePaidCheckout) {
      router.push("/flow/generation");
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);
    void startPaidCheckout()
      .catch((error: unknown) => {
        if (isMiniAppApiError(error)) {
          console.error("[miniapp-checkout]", error.apiError?.error_code, error.apiError?.message);
        }
        setErrorMessage(getCheckoutErrorMessage(error));
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  }, [draft.product_type, isSubmitting, router, usePaidCheckout]);

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref={draft.product_type === "main_product" ? "/flow/questionnaire" : "/flow/birth-step-2"} balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <div className="wireframe-progress">
          <div className="wireframe-row-between">
            <span>Шаг 3 из 3</span>
            <span>Подтверждение</span>
          </div>
          <div className="wireframe-progress-bar">
            <span style={{ width: "100%" }} />
          </div>
        </div>

        <h1 className="wireframe-page-title">Проверьте данные</h1>
        <p className="wireframe-page-subtitle">{copy.flow.confirmationSubtitle}</p>

        {errorMessage ? <p className="wireframe-page-subtitle">{errorMessage}</p> : null}

        <PageBlock title="Личные данные">
          <dl className="wireframe-summary-grid">
            <div><dt>Имя</dt><dd>{draft.name}</dd></div>
            <div><dt>Пол</dt><dd>{draft.gender}</dd></div>
            <div><dt>Дата рождения</dt><dd>{draft.birth_date}</dd></div>
            <div><dt>Время</dt><dd>{draft.birth_time}</dd></div>
            <div className="full"><dt>Место рождения</dt><dd>{draft.birth_city}</dd></div>
            <div className="full"><dt>Язык разбора</dt><dd>{draft.language}</dd></div>
          </dl>
        </PageBlock>

        <PageBlock title="Выбранный продукт">
          <div className="wireframe-row-between wireframe-gap-start">
            <div>
              <h2 className="wireframe-card-title">{product.title}</h2>
              <p className="wireframe-card-subtitle">{product.detailDescription}</p>
            </div>
            <strong className="wireframe-price-strong">{product.priceLabel}</strong>
          </div>
        </PageBlock>
      </div>

      <FooterActionBar>
        <button
          type="button"
          className="wireframe-button wireframe-button-primary"
          disabled={isSubmitting}
          onClick={handleContinue}
        >
          {ctaLabel}
        </button>
        <Link href={draft.product_type === "main_product" ? "/flow/questionnaire" : "/flow/birth-step-2"} className="wireframe-button wireframe-button-secondary">
          Назад
        </Link>
      </FooterActionBar>
    </div>
  );
}
