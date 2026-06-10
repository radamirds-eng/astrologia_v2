"use client";

import Link from "next/link";
import { BrandHeader, PageBlock } from "@/components/miniapp/Wireframe";

export default function EmptyReportsPage() {
  return (
    <div className="wireframe-page">
      <BrandHeader />
      <div className="wireframe-content">
        <section className="wireframe-section-intro">
          <h1 className="wireframe-page-title">Мои отчёты</h1>
        </section>

        <PageBlock title="У вас пока нет разборов." subtitle="Начните с бесплатного разбора, и первый отчёт появится здесь.">
          <Link href="/reports/free" className="wireframe-button wireframe-button-primary">
            Получить первый разбор
          </Link>
        </PageBlock>
      </div>
    </div>
  );
}
