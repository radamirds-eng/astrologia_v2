"use client";

import Link from "next/link";
import { BrandHeader, PageBlock, ProductBadge } from "@/components/miniapp/Wireframe";
import { getReports } from "@/features/miniapp/state";

export default function MyReportsPage() {
  const reports = getReports();

  return (
    <div className="wireframe-page">
      <BrandHeader />
      <div className="wireframe-content">
        <section className="wireframe-section-intro">
          <h1 className="wireframe-page-title">Мои отчёты</h1>
        </section>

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
                  Открыть
                </Link>
                <Link href="#" className="wireframe-button wireframe-button-secondary">
                  PDF
                </Link>
              </div>
            </PageBlock>
          ))}
        </div>

        <Link href="/my-reports/empty" className="wireframe-text-link">
          Посмотреть пустое состояние
        </Link>
      </div>
    </div>
  );
}
