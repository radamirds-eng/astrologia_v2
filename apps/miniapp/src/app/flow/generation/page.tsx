"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ScreenHeader } from "@/components/miniapp/Wireframe";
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

  useEffect(() => {
    let cancelled = false;
    let timer: number | undefined;

    const finish = (reportId: string) => {
      if (!cancelled) {
        router.replace(`/reports/result/${reportId}`);
      }
    };

    const handleError = (error: unknown) => {
      if (cancelled) {
        return;
      }

      if (isMiniAppApiError(error)) {
        if (error.apiError?.error_code) {
          console.error("[miniapp-generation]", error.apiError.error_code, error.apiError.message);
        }
        setErrorMessage(error.userMessage);
        return;
      }

      console.error("[miniapp-generation]", error);
      setErrorMessage("Не удалось получить разбор. Проверь подключение и попробуй ещё раз.");
    };

    const runGeneration = () => {
      void generateReport().then((report) => finish(report.id)).catch(handleError);
    };

    if (getDataSource() === "demo") {
      timer = window.setTimeout(runGeneration, 800);
    } else {
      runGeneration();
    }

    return () => {
      cancelled = true;
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
    };
  }, [router]);

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref="/flow/confirmation" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        {!errorMessage ? (
          <section className="wireframe-loading">
            <div className="wireframe-loading-orb" />
            <h1 className="wireframe-page-title">{product.title}</h1>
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
            <Link href="/flow/confirmation" className="wireframe-button wireframe-button-secondary">
              Вернуться и проверить данные
            </Link>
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
