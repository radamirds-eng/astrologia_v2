"use client";

import Link from "next/link";
import { BrandHeader, PageBlock, ProductBadge } from "@/components/miniapp/Wireframe";
import { getReports } from "@/features/miniapp/state";
import { getMiniAppCopy, getMiniAppLayout, getProductById } from "@/features/miniapp/runtime";

export default function ReportResultPage({ params }: { params: { reportId: string } }) {
  const report = getReports().find((item) => item.id === params.reportId) ?? getReports()[0];
  const product = getProductById(report.productType);
  const copy = getMiniAppCopy();
  const layout = getMiniAppLayout();

  return (
    <div className={`wireframe-page miniapp-layout-result-${layout.resultVariant}`}>
      <BrandHeader />
      <div className="wireframe-content">
        <section className="wireframe-result-head">
          <div>
            <h1 className="wireframe-page-title">{report.title}</h1>
            <p className="wireframe-page-subtitle">{report.birthSummary.name}</p>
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

        <PageBlock title="Главные выводы" subtitle={report.keyInsight} />

        {report.sections
          .filter((section) => section.title !== "Главные выводы")
          .map((section) => (
            <PageBlock key={section.title} title={section.title} subtitle={section.body} />
          ))}

        <PageBlock title={copy.result.pdfActionsTitle}>
          <div className="wireframe-inline-actions">
            <Link href="#" className="wireframe-button wireframe-button-primary">Скачать PDF</Link>
            <Link href="#" className="wireframe-square-button">↗</Link>
          </div>
        </PageBlock>

        {product.id !== "main_product" ? (
          <PageBlock title={copy.result.upsellTitle} subtitle={copy.result.upsellBody} >
            <Link href="/reports/main_product" className="wireframe-button wireframe-button-secondary">
              {copy.result.upsellCtaLabel}
            </Link>
          </PageBlock>
        ) : null}
      </div>
    </div>
  );
}
