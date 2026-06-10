"use client";

import Link from "next/link";
import { FooterActionBar, PageBlock, ScreenHeader } from "@/components/miniapp/Wireframe";
import { getDraft } from "@/features/miniapp/state";
import { getBrandName, getConfirmationCtaLabel, getMiniAppCopy, getProductById } from "@/features/miniapp/runtime";

export default function ConfirmationPage() {
  const draft = getDraft();
  const product = getProductById(draft.product_type);
  const copy = getMiniAppCopy();
  const ctaLabel = getConfirmationCtaLabel(product);

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref={draft.product_type === "main_product" ? "/flow/questionnaire" : "/flow/birth-step-2"} balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <div className="wireframe-progress">
          <div className="wireframe-row-between">
            <span>Шаг 3 из 3</span>
            <span>Подтверждение</span>
          </div>
          <div className="wireframe-progress-bar">
            <span style={{ width: "100%" }} />
          </div>
        </div>

        <h1 className="wireframe-page-title">Проверьте данные</h1>
        <p className="wireframe-page-subtitle">{copy.flow.confirmationSubtitle}</p>

        <PageBlock title="Личные данные">
          <dl className="wireframe-summary-grid">
            <div><dt>Имя</dt><dd>{draft.name}</dd></div>
            <div><dt>Пол</dt><dd>{draft.gender}</dd></div>
            <div><dt>Дата рождения</dt><dd>{draft.birth_date}</dd></div>
            <div><dt>Время</dt><dd>{draft.birth_time}</dd></div>
            <div className="full"><dt>Место рождения</dt><dd>{draft.birth_city}</dd></div>
            <div className="full"><dt>Язык разбора</dt><dd>{draft.language}</dd></div>
          </dl>
        </PageBlock>

        <PageBlock title="Выбранный продукт">
          <div className="wireframe-row-between wireframe-gap-start">
            <div>
              <h2 className="wireframe-card-title">{product.title}</h2>
              <p className="wireframe-card-subtitle">{product.detailDescription}</p>
            </div>
            <strong className="wireframe-price-strong">{product.priceLabel}</strong>
          </div>
        </PageBlock>
      </div>

      <FooterActionBar>
        <Link href="/flow/generation" className="wireframe-button wireframe-button-primary">
          {ctaLabel}
        </Link>
        <Link href={draft.product_type === "main_product" ? "/flow/questionnaire" : "/flow/birth-step-2"} className="wireframe-button wireframe-button-secondary">
          Назад
        </Link>
      </FooterActionBar>
    </div>
  );
}
