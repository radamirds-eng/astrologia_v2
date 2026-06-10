"use client";

import Link from "next/link";
import { BrandHeader, PageBlock } from "@/components/miniapp/Wireframe";
import { getMiniAppCopy } from "@/features/miniapp/runtime";

export default function EmptyReportsPage() {
  const copy = getMiniAppCopy();

  return (
    <div className="wireframe-page">
      <BrandHeader />
      <div className="wireframe-content">
        <section className="wireframe-section-intro">
          <h1 className="wireframe-page-title">{copy.myReports.pageTitle}</h1>
        </section>

        <PageBlock title={copy.myReports.emptyTitle} subtitle={copy.myReports.emptyBody}>
          <Link href="/reports/free" className="wireframe-button wireframe-button-primary">
            {copy.myReports.emptyCta}
          </Link>
        </PageBlock>
      </div>
    </div>
  );
}
