"use client";

import Link from "next/link";
import { BrandHeader, PageBlock, ProductBadge } from "@/components/miniapp/Wireframe";
import { getReports } from "@/features/miniapp/state";
import { getMiniAppCopy } from "@/features/miniapp/runtime";

export default function MyReportsPage() {
  const reports = getReports();
  const copy = getMiniAppCopy();

  return (
    <div className="wireframe-page">
      <BrandHeader />
      <div className="wireframe-content">
        <section className="wireframe-section-intro">
          <h1 className="wireframe-page-title">{copy.myReports.pageTitle}</h1>
        </section>

        {reports.length === 0 ? (
          <PageBlock title={copy.myReports.emptyTitle} subtitle={copy.myReports.emptyBody}>
            <Link href="/reports/free" className="wireframe-button wireframe-button-primary">
              {copy.myReports.emptyCta}
            </Link>
          </PageBlock>
        ) : (
          <div className="wireframe-stack">
            {reports.map((report) => (
              <PageBlock key={report.id}>
                <div className="wireframe-row-between wireframe-gap-start">
                  <div>
                    <h2 className="wireframe-card-title">{report.title}</h2>
                    <p className="wireframe-card-subtitle">{report.createdAtLabel}</p>
                  </div>
                  <ProductBadge label={report.status} />
                </div>
                <div className="wireframe-inline-actions">
                  <Link href={`/reports/result/${report.id}`} className="wireframe-button wireframe-button-primary">
                    {copy.myReports.openCta}
                  </Link>
                  <span className="wireframe-card-subtitle">{copy.myReports.pdfSoonLabel}</span>
                </div>
              </PageBlock>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
