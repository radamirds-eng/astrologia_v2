"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ScreenHeader } from "@/components/miniapp/Wireframe";
import { brandName, getProductById, loadingSteps } from "@/features/miniapp/content";
import { createGeneratedReport, getDraft } from "@/features/miniapp/state";

export default function GenerationPage() {
  const router = useRouter();
  const draft = getDraft();
  const product = getProductById(draft.product_type);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const report = createGeneratedReport();
      router.replace(`/reports/result/${report.id}`);
    }, 800);

    return () => window.clearTimeout(timer);
  }, [router]);

  return (
    <div className="wireframe-page">
      <ScreenHeader title={brandName} backHref="/flow/confirmation" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <section className="wireframe-loading">
          <div className="wireframe-loading-orb" />
          <h1 className="wireframe-page-title">{product.title}</h1>
          <p className="wireframe-page-subtitle">Мы собираем ваш разбор по утверждённой структуре.</p>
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
