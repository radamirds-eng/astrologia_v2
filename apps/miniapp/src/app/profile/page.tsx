"use client";

import Link from "next/link";
import { BrandHeader, PageBlock } from "@/components/miniapp/Wireframe";
import { getDraft, getBalanceAmount } from "@/features/miniapp/state";
import { profilePreset } from "@/features/miniapp/content";

export default function ProfilePage() {
  const draft = getDraft();
  const balance = getBalanceAmount();

  return (
    <div className="wireframe-page">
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

        <PageBlock title="Мои данные рождения">
          <dl className="wireframe-profile-grid">
            <div><dt>Дата:</dt><dd>{draft.birth_date}</dd></div>
            <div><dt>Время:</dt><dd>{draft.birth_time}</dd></div>
            <div><dt>Место:</dt><dd>{draft.birth_city}</dd></div>
          </dl>
        </PageBlock>

        <PageBlock>
          <div className="wireframe-row-between wireframe-gap-start">
            <div>
              <p className="wireframe-card-subtitle">Текущий баланс</p>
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
          <Link href="#" className="wireframe-list-row"><span>Язык</span><strong>{profilePreset.language}</strong></Link>
          <Link href="#" className="wireframe-list-row"><span>Поддержка</span><strong>›</strong></Link>
          <Link href="#" className="wireframe-list-row"><span>Политика конфиденциальности</span><strong>›</strong></Link>
          <Link href="#" className="wireframe-list-row"><span>Пользовательское соглашение</span><strong>›</strong></Link>
        </div>
      </div>
    </div>
  );
}
