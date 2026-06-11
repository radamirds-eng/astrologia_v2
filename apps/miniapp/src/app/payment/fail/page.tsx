"use client";

import Link from "next/link";
import { FooterActionBar, PageBlock, ScreenHeader } from "@/components/miniapp/Wireframe";
import { getDraft } from "@/features/miniapp/state";
import { getBrandName, getMiniAppCopy, getProductById } from "@/features/miniapp/runtime";

export default function PaymentFailPage() {
  const draft = getDraft();
  const product = getProductById(draft.product_type);
  const copy = getMiniAppCopy();

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref="/flow/confirmation" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <h1 className="wireframe-page-title">Оплата не выполнена</h1>
        <p className="wireframe-page-subtitle">
          Платёж для «{product.title}» не был завершён. Вы можете вернуться и попробовать снова.
        </p>

        <PageBlock title="Что дальше">
          <p className="wireframe-page-subtitle">
            Проверьте данные на экране подтверждения и повторите оплату, когда будете готовы.
          </p>
        </PageBlock>
      </div>

      <FooterActionBar>
        <Link href="/flow/confirmation" className="wireframe-button wireframe-button-primary">
          {copy.flow.backToConfirmationCta}
        </Link>
        <Link href={`/reports/${product.id}`} className="wireframe-button wireframe-button-secondary">
          К продукту
        </Link>
      </FooterActionBar>
    </div>
  );
}
