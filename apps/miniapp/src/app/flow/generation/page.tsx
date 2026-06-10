"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ScreenHeader } from "@/components/miniapp/Wireframe";
import { createGeneratedReport, getDraft } from "@/features/miniapp/state";
import { getBrandName, getLoadingSteps, getMiniAppCopy, getProductById } from "@/features/miniapp/runtime";

export default function GenerationPage() {
  const router = useRouter();
  const draft = getDraft();
  const product = getProductById(draft.product_type);
  const copy = getMiniAppCopy();
  const loadingSteps = getLoadingSteps();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const report = createGeneratedReport();
      router.replace(`/reports/result/${report.id}`);
    }, 800);

    return () => window.clearTimeout(timer);
  }, [router]);

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref="/flow/confirmation" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <section className="wireframe-loading">
          <div className="wireframe-loading-orb" />
          <h1 className="wireframe-page-title">{product.title}</h1>
          <p className="wireframe-page-subtitle">{copy.flow.generationSubtitle}</p>
        </section>

        <div className="wireframe-card">
          <ul className="wireframe-loading-steps">
            {loadingSteps.map((step, index) => (
              <li key={step} className={index < 3 ? "active" : undefined}>
                <span className="wireframe-loading-step-dot" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
