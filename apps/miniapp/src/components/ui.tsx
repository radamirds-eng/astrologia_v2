import Link from "next/link";

export function ThemedHeroPanel({ children }: { children: React.ReactNode }) {
  return <section className="theme-hero-panel">{children}</section>;
}

export function PageHeader({
  eyebrow,
  title,
  children
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-6 space-y-3">
      {eyebrow ? <p className="text-sm font-semibold text-[var(--app-accent)]">{eyebrow}</p> : null}
      <h1 className="text-4xl font-semibold leading-tight tracking-normal">{title}</h1>
      {children ? <div className="text-base leading-7 text-[var(--app-muted)]">{children}</div> : null}
    </header>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section
      className={`theme-card rounded-[var(--app-card-radius)] border-[length:var(--app-card-border-width)] border-[var(--app-border)] bg-[var(--app-surface)] p-5 shadow-[var(--app-card-shadow)] backdrop-blur-xl ${className}`}
    >
      {children}
    </section>
  );
}

export function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="theme-button theme-button-primary flex min-h-12 items-center justify-center rounded-[var(--app-button-radius)] bg-[var(--app-button-bg)] px-5 text-center text-sm font-bold text-[var(--app-accent-text)] shadow-[var(--app-button-shadow)]"
    >
      {children}
    </Link>
  );
}

export function SecondaryLink({
  href,
  children,
  onClick
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="theme-button theme-button-secondary flex min-h-12 items-center justify-center rounded-[var(--app-button-radius)] border border-[var(--app-border)] bg-[var(--app-surface-soft)] px-5 text-center text-sm font-bold text-[var(--app-text)]"
    >
      {children}
    </Link>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-semibold leading-snug">{children}</h2>;
}
