"use client";

import Link from "next/link";
import { BrandHeader, PageBlock, ProductBadge } from "@/components/miniapp/Wireframe";
import { getMiniAppCopy, getMiniAppLayout, getProducts } from "@/features/miniapp/runtime";

export default function ReportsCatalogPage() {
  const products = getProducts();
  const copy = getMiniAppCopy();
  const layout = getMiniAppLayout();

  return (
    <div className={`wireframe-page miniapp-layout-catalog-${layout.catalogVariant}`}>
      <BrandHeader />
      <div className="wireframe-content">
        <section className="wireframe-section-intro">
          <h1 className="wireframe-page-title">{copy.reports.catalogTitle}</h1>
          <p className="wireframe-page-subtitle">{copy.reports.catalogSubtitle}</p>
        </section>

        <div className="wireframe-stack">
          {products.map((product) => (
            <article
              key={product.id}
              className={product.id === "free" ? "wireframe-product-card wireframe-product-card-dark" : "wireframe-product-card"}
            >
              <div className="wireframe-row-between">
                <h2 className="wireframe-product-title">{product.title}</h2>
                <ProductBadge label={product.priceLabel} strong={product.id === "free"} />
              </div>
              <p className="wireframe-product-description">{product.summary}</p>
              <div className="wireframe-meta-row">
                <span>{product.durationLabel}</span>
                <span>{product.pagesLabel}</span>
                {product.badge ? <ProductBadge label={product.badge} /> : null}
              </div>
              <Link href={`/reports/${product.id}`} className={product.id === "free" ? "wireframe-button wireframe-button-light" : "wireframe-button wireframe-button-secondary"}>
                {product.cardCtaLabel}
              </Link>
            </article>
          ))}
        </div>

        <PageBlock title={copy.reports.catalogFootnoteTitle} subtitle={copy.reports.catalogFootnoteBody} />
      </div>
    </div>
  );
}
