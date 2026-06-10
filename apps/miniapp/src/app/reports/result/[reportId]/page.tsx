"use client";

import Link from "next/link";
import { BrandHeader, PageBlock, ProductBadge } from "@/components/miniapp/Wireframe";
import { getReports } from "@/features/miniapp/state";
import { getMiniAppCopy, getMiniAppLayout, getProductById } from "@/features/miniapp/runtime";

export default function ReportResultPage({ params }: { params: { reportId: string } }) {
  const copy = getMiniAppCopy();
  const layout = getMiniAppLayout();
  const report = getReports().find((item) => item.id === params.reportId);

  if (!report) {
    return (
      <div className={`wireframe-page miniapp-layout-result-${layout.resultVariant}`}>
        <BrandHeader />
        <div className="wireframe-content">
          <PageBlock title={copy.result.notFoundTitle} subtitle={copy.result.notFoundBody}>
            <Link href="/reports" className="wireframe-button wireframe-button-primary">
              {copy.result.notFoundCta}
            </Link>
          </PageBlock>
        </div>
      </div>
    );
  }

  const product = getProductById(report.productType);
  const firstSection = report.sections[0];
  const showKeyInsight =
    report.status !== "Ошибка" &&
    Boolean(report.keyInsight) &&
    firstSection?.title !== "Ваш разбор";
  const contentSections = report.sections.filter((section) => section.title !== "Главные выводы");

  if (report.status === "Ошибка") {
    return (
      <div className={`wireframe-page miniapp-layout-result-${layout.resultVariant}`}>
        <BrandHeader />
        <div className="wireframe-content">
          <section className="wireframe-result-head">
            <div>
              <h1 className="wireframe-page-title">{report.title}</h1>
            </div>
            <ProductBadge label={report.status} strong />
          </section>
          <PageBlock title={copy.result.errorTitle} subtitle={copy.result.errorBody}>
            <Link href="/reports" className="wireframe-button wireframe-button-primary">
              {copy.result.notFoundCta}
            </Link>
          </PageBlock>
        </div>
      </div>
    );
  }

  return (
    <div className={`wireframe-page miniapp-layout-result-${layout.resultVariant}`}>
      <BrandHeader />
      <div className="wireframe-content">
        <section className="wireframe-result-head">
          <div>
            <h1 className="wireframe-page-title">{report.title}</h1>
          </div>
          <ProductBadge label={report.status} strong />
        </section>

        <PageBlock>
          <div className="wireframe-birth-summary">
            <span>{report.birthSummary.name}</span>
            <span>{report.birthSummary.birthDate}</span>
            <span>{report.birthSummary.birthTime}</span>
            <span>{report.birthSummary.birthCity}</span>
          </div>
        </PageBlock>

        {showKeyInsight ? <PageBlock title="Главные выводы" subtitle={report.keyInsight} /> : null}

        {contentSections.map((section) => (
          <PageBlock key={section.title} title={section.title} subtitle={section.body} />
        ))}

        <PageBlock title={copy.result.pdfActionsTitle}>
          <p className="wireframe-card-subtitle">{copy.result.pdfSoonLabel}</p>
        </PageBlock>

        {product.id !== "main_product" ? (
          <PageBlock title={copy.result.upsellTitle} subtitle={copy.result.upsellBody}>
            <Link href="/reports/main_product" className="wireframe-button wireframe-button-secondary">
              {copy.result.upsellCtaLabel}
            </Link>
          </PageBlock>
        ) : null}
      </div>
    </div>
  );
}
