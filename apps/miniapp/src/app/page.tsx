"use client";

import Link from "next/link";
import { BrandHeader, PageBlock } from "@/components/miniapp/Wireframe";
import { getBalanceAmount, getReports, setSelectedProduct } from "@/features/miniapp/state";
import { getBrandContent, getMiniAppCopy, getMiniAppLayout, getProducts } from "@/features/miniapp/runtime";

export default function HomePage() {
  const reports = getReports();
  const latestReport = reports[0] ?? null;
  const balance = getBalanceAmount();
  const brand = getBrandContent();
  const copy = getMiniAppCopy();
  const layout = getMiniAppLayout();
  const products = getProducts();
  const heroProduct = products.find((product) => product.id === "free") ?? products[0] ?? null;

  return (
    <div className={`wireframe-page miniapp-layout-home-${layout.homeVariant}`}>
      <BrandHeader />
      <div className="wireframe-content">
        <section className="wireframe-section-intro">
          <h1 className="wireframe-home-title">{brand.welcomeTitle}</h1>
          <p className="wireframe-home-subtitle">{brand.welcomeSubtitle}</p>
        </section>

        <PageBlock title={brand.heroTitle} subtitle={brand.heroSubtitle}>
          {heroProduct ? (
            <Link
              href={`/reports/${heroProduct.id}`}
              className="wireframe-button wireframe-button-primary"
              onClick={() => setSelectedProduct(heroProduct.id)}
            >
              {heroProduct.detailCtaLabel}
            </Link>
          ) : (
            <p className="wireframe-page-subtitle">Разборы сейчас недоступны</p>
          )}
        </PageBlock>

        <PageBlock>
          <div className="wireframe-row-between wireframe-gap-start">
            <div>
              <p className="wireframe-card-subtitle uppercase">Ваш баланс</p>
              <strong className="wireframe-balance-inline">₽ {balance}</strong>
            </div>
            <Link href="/profile/balance" className="wireframe-button wireframe-button-secondary compact">
              Пополнить
            </Link>
          </div>
        </PageBlock>

        <section>
          <h2 className="wireframe-section-title">{copy.home.popularProductsTitle}</h2>
          <div className="wireframe-horizontal-cards">
            {products.map((product) => (
              <Link key={product.id} href={`/reports/${product.id}`} className="wireframe-mini-product">
                <strong>{product.title}</strong>
                <p>{product.detailDescription}</p>
                <div className="wireframe-row-between">
                  <span>{product.priceLabel}</span>
                  <span>↗</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {latestReport ? (
          <Link href={`/reports/result/${latestReport.id}`} className="wireframe-report-preview">
            <div>
              <strong>{latestReport.title}</strong>
              <p>{copy.home.recentReportLabel}: {latestReport.createdAtLabel}</p>
            </div>
            <span>›</span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}
