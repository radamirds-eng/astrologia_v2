"use client";

import Link from "next/link";
import { BrandHeader, PageBlock } from "@/components/miniapp/Wireframe";
import { getDraft, getBalanceAmount } from "@/features/miniapp/state";
import { getMiniAppCopy, getMiniAppLayout, getProfilePreset, getSupportLinks } from "@/features/miniapp/runtime";

export default function ProfilePage() {
  const draft = getDraft();
  const balance = getBalanceAmount();
  const profilePreset = getProfilePreset();
  const copy = getMiniAppCopy();
  const layout = getMiniAppLayout();
  const support = getSupportLinks();

  return (
    <div className={`wireframe-page miniapp-layout-profile-${layout.profileVariant}`}>
      <BrandHeader />
      <div className="wireframe-content">
        <PageBlock>
          <div className="wireframe-profile-head">
            <div className="wireframe-profile-avatar" />
            <div>
              <h1 className="wireframe-page-title small">{profilePreset.fullName}</h1>
              <p className="wireframe-page-subtitle">{profilePreset.phone}</p>
              <span className="wireframe-badge">{profilePreset.planLabel}</span>
            </div>
          </div>
        </PageBlock>

        <PageBlock title={copy.profile.birthDataTitle}>
          <dl className="wireframe-profile-grid">
            <div><dt>Дата:</dt><dd>{draft.birth_date}</dd></div>
            <div><dt>Время:</dt><dd>{draft.birth_time}</dd></div>
            <div><dt>Место:</dt><dd>{draft.birth_city}</dd></div>
          </dl>
        </PageBlock>

        <PageBlock>
          <div className="wireframe-row-between wireframe-gap-start">
            <div>
              <p className="wireframe-card-subtitle">{copy.profile.balanceTitle}</p>
              <strong className="wireframe-balance-inline">₽ {balance.toFixed(2)}</strong>
            </div>
            <div className="wireframe-inline-actions">
              <Link href="/profile/balance" className="wireframe-button wireframe-button-primary">
                Пополнить
              </Link>
              <Link href="/profile/balance" className="wireframe-button wireframe-button-secondary">
                История операций
              </Link>
            </div>
          </div>
        </PageBlock>

        <div className="wireframe-list-card">
          <Link href="#" className="wireframe-list-row"><span>{support.languageLabel}</span><strong>{support.languageValue}</strong></Link>
          <Link href={`https://t.me/${support.supportValue.replace("@", "")}`} className="wireframe-list-row"><span>{support.supportLabel}</span><strong>{support.supportValue}</strong></Link>
          <Link href={support.privacyUrl} className="wireframe-list-row"><span>{support.privacyLabel}</span><strong>›</strong></Link>
          <Link href={support.termsUrl} className="wireframe-list-row"><span>{support.termsLabel}</span><strong>›</strong></Link>
          {support.refundPolicyUrl ? (
            <Link href={support.refundPolicyUrl} className="wireframe-list-row"><span>{support.refundPolicyLabel}</span><strong>›</strong></Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
