"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrandName } from "@/features/miniapp/runtime";
import type { ProductType } from "@/features/miniapp/types";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function ScreenHeader({
  title,
  backHref,
  balanceLabel = "₽ 0",
  centered = false
}: {
  title: string;
  backHref?: string;
  balanceLabel?: string;
  centered?: boolean;
}) {
  const router = useRouter();

  return (
    <header className="wireframe-topbar">
      <div className="wireframe-topbar-side">
        {backHref ? (
          <button type="button" className="wireframe-icon-button" onClick={() => router.push(backHref)} aria-label="Назад">
            ←
          </button>
        ) : (
          <div className="wireframe-avatar">◌</div>
        )}
      </div>
      <div className={cx("wireframe-topbar-title", centered && "text-center")}>{title}</div>
      <div className="wireframe-balance-chip">{balanceLabel}</div>
    </header>
  );
}

export function BrandHeader({ title = getBrandName(), balanceLabel = "₽ 0" }: { title?: string; balanceLabel?: string }) {
  return <ScreenHeader title={title} balanceLabel={balanceLabel} />;
}

export function PageBlock({
  title,
  subtitle,
  children,
  className
}: {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cx("wireframe-card", className)}>
      {title ? <h2 className="wireframe-card-title">{title}</h2> : null}
      {subtitle ? <p className="wireframe-card-subtitle">{subtitle}</p> : null}
      {children}
    </section>
  );
}

export function PrimaryButton({
  href,
  children,
  className
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const content = <span className={cx("wireframe-button wireframe-button-primary", className)}>{children}</span>;
  return href ? <Link href={href}>{content}</Link> : content;
}

export function SecondaryButton({
  href,
  children,
  className
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const content = <span className={cx("wireframe-button wireframe-button-secondary", className)}>{children}</span>;
  return href ? <Link href={href}>{content}</Link> : content;
}

export function FooterActionBar({ children }: { children: React.ReactNode }) {
  return <div className="wireframe-footer-actions">{children}</div>;
}

export function ProductBadge({ label, strong }: { label: string; strong?: boolean }) {
  return <span className={cx("wireframe-badge", strong && "wireframe-badge-strong")}>{label}</span>;
}

export function ProductLink({
  productId,
  children
}: {
  productId: ProductType;
  children: React.ReactNode;
}) {
  return <Link href={`/reports/${productId}`}>{children}</Link>;
}
