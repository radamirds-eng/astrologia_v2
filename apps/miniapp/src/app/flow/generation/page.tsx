"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ScreenHeader } from "@/components/miniapp/Wireframe";
import { trackEvent } from "@/features/analytics/analyticsClient";
import { getDataSource } from "@/features/api/config";
import { isMiniAppApiError } from "@/features/api/errors";
import { getDraft } from "@/features/miniapp/state";
import { getBrandName, getLoadingSteps, getMiniAppCopy, getProductById } from "@/features/miniapp/runtime";
import { generateReport } from "@/features/reading/reportGeneration";

export default function GenerationPage() {
  const router = useRouter();
  const draft = getDraft();
  const product = getProductById(draft.product_type);
  const copy = getMiniAppCopy();
  const loadingSteps = getLoadingSteps();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);
  const formSubmitTrackedRef = useRef(false);

  const runGeneration = useCallback(() => {
    setErrorMessage(null);
    setIsRetrying(true);

    if (!formSubmitTrackedRef.current) {
      formSubmitTrackedRef.current = true;
      trackEvent({ eventName: "form_submit", productType: draft.product_type });
    }

    void generateReport()
      .then((report) => {
        router.replace(`/reports/result/${report.id}`);
      })
      .catch((error: unknown) => {
        if (isMiniAppApiError(error)) {
          if (error.apiError?.error_code) {
            console.error("[miniapp-generation]", error.apiError.error_code, error.apiError.message);
          }
          setErrorMessage(error.userMessage);
          return;
        }

        console.error("[miniapp-generation]", error);
        setErrorMessage("Не удалось подготовить разбор. Проверьте подключение и попробуйте снова.");
      })
      .finally(() => {
        setIsRetrying(false);
      });
  }, [draft.product_type, router]);

  useEffect(() => {
    if (getDataSource() === "api" && !product.isFree) {
      router.replace("/flow/confirmation");
      return;
    }

    let cancelled = false;
    let timer: number | undefined;

    const start = () => {
      if (!cancelled) {
        runGeneration();
      }
    };

    if (getDataSource() === "demo") {
      timer = window.setTimeout(start, 800);
    } else {
      start();
    }

    return () => {
      cancelled = true;
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
    };
  }, [product.isFree, router, runGeneration]);

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref="/flow/confirmation" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        {!errorMessage ? (
          <section className="wireframe-loading">
            <div className="wireframe-loading-orb" />
            <h1 className="wireframe-page-title">{copy.flow.generationLoadingTitle}</h1>
            <p className="wireframe-page-subtitle">{product.title}</p>
            <p className="wireframe-page-subtitle">{copy.flow.generationSubtitle}</p>
          </section>
        ) : (
          <section className="wireframe-form-section">
            <h1 className="wireframe-page-title">{product.title}</h1>
            <p className="wireframe-page-subtitle">{errorMessage}</p>
          </section>
        )}

        <div className="wireframe-card">
          {errorMessage ? (
            <div className="wireframe-stack">
              <button
                type="button"
                className="wireframe-button wireframe-button-primary"
                disabled={isRetrying}
                onClick={runGeneration}
              >
                {copy.flow.retryCta}
              </button>
              <Link href="/flow/confirmation" className="wireframe-button wireframe-button-secondary">
                {copy.flow.backToConfirmationCta}
              </Link>
            </div>
          ) : (
            <ul className="wireframe-loading-steps">
              {loadingSteps.map((step, index) => (
                <li key={step} className={index < 3 ? "active" : undefined}>
                  <span className="wireframe-loading-step-dot" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
