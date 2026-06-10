"use client";

import Link from "next/link";
import { FooterActionBar, PageBlock, ProductBadge, ScreenHeader } from "@/components/miniapp/Wireframe";
import { getMiniAppLayout, getProductById } from "@/features/miniapp/runtime";
import { setSelectedProduct } from "@/features/miniapp/state";
import type { ProductType } from "@/features/miniapp/types";

export default function ProductDetailPage({ params }: { params: { productId: ProductType } }) {
  const product = getProductById(params.productId);
  const layout = getMiniAppLayout();

  const handleSelect = () => {
    setSelectedProduct(product.id);
  };

  return (
    <div className={`wireframe-page miniapp-layout-product-detail-${layout.productDetailVariant}`}>
      <ScreenHeader title="Детали разбора" backHref="/reports" centered balanceLabel=" " />
      <div className="wireframe-content">
        <section className="wireframe-detail-hero">
          <div className="wireframe-detail-placeholder" />
          <h1 className="wireframe-detail-title">{product.title}</h1>
          <p className="wireframe-detail-subtitle">{product.detailDescription}</p>
          <ProductBadge label={`Готовность: ${product.durationLabel.replace("~", "")}`} />
        </section>

        <PageBlock title="Что входит в разбор">
          <ul className="wireframe-checklist">
            {product.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </PageBlock>

        <PageBlock title="Как это работает">
          <ol className="wireframe-steps">
            <li>Заполните данные о рождении (дата, время, город)</li>
            <li>{product.recommendation}</li>
            <li>Получите подробный текстовый отчёт</li>
          </ol>
        </PageBlock>
      </div>

      <FooterActionBar>
        <div className="wireframe-price-row">
          <span>Стоимость</span>
          <strong>{product.priceLabel}</strong>
        </div>
        <Link
          href="/flow/birth-step-1"
          className="wireframe-button wireframe-button-primary"
          onClick={handleSelect}
        >
          {product.detailCtaLabel}
        </Link>
        <Link href="/reports" className="wireframe-button wireframe-button-secondary">
          Назад к разборам
        </Link>
      </FooterActionBar>
    </div>
  );
}
