"use client";

import { useTheme } from "@/features/theme/ThemeProvider";
import { BottomNav } from "./BottomNav";

function ThemeDecor() {
  const { theme } = useTheme();

  if (theme.decorativeStyle === "gold") {
    return (
      <>
        <div className="absolute left-8 top-16 h-56 w-56 rounded-full border border-[var(--app-border)] opacity-80" />
        <div className="absolute left-20 top-28 h-32 w-32 rounded-full border border-[var(--app-border)] opacity-60" />
        <div className="absolute right-8 top-20 h-px w-28 rotate-12 bg-[var(--app-border)]" />
        <div className="absolute right-20 top-36 h-1.5 w-1.5 rounded-full bg-[var(--app-accent)]" />
        <div className="absolute bottom-40 left-10 h-px w-40 -rotate-12 bg-[var(--app-border)]" />
        <div className="absolute bottom-52 left-40 h-1 w-1 rounded-full bg-[var(--app-accent)]" />
      </>
    );
  }

  if (theme.decorativeStyle === "love") {
    return (
      <>
        <div className="absolute -left-10 top-20 h-44 w-44 rounded-full bg-[var(--app-glow)] blur-2xl" />
        <div className="absolute right-8 top-28 h-20 w-20 rounded-full border border-[var(--app-border)] bg-[var(--app-surface-soft)]" />
        <div className="absolute right-16 top-40 h-12 w-12 rotate-45 rounded-[18px] bg-[var(--app-glow)]" />
        <div className="absolute bottom-36 left-8 h-28 w-40 rounded-full border border-[var(--app-border)] opacity-70" />
      </>
    );
  }

  if (theme.decorativeStyle === "velvet") {
    return (
      <>
        <div className="absolute left-1/2 top-0 h-72 w-48 -translate-x-1/2 rounded-b-full bg-[var(--app-glow)] blur-3xl" />
        <div className="absolute inset-x-6 top-16 h-[calc(100%-160px)] border border-[var(--app-border)] opacity-45" />
        <div className="absolute right-10 top-28 h-24 w-10 rounded-full bg-[var(--app-glow)] blur-xl" />
        <div className="absolute left-10 bottom-40 h-28 w-10 rounded-full bg-[var(--app-glow)] blur-xl" />
      </>
    );
  }

  if (theme.decorativeStyle === "dream") {
    return (
      <>
        <div className="absolute left-6 top-24 h-44 w-44 rounded-full border border-[var(--app-border)] opacity-70" />
        <div className="absolute left-16 top-32 h-28 w-28 rounded-full border border-[var(--app-border)] opacity-60" />
        <div className="absolute right-6 top-20 h-36 w-36 rounded-full bg-[var(--app-glow)] blur-2xl" />
        <div className="absolute right-12 bottom-40 h-24 w-24 rounded-full border border-dashed border-[var(--app-border)] opacity-70" />
      </>
    );
  }

  return (
    <>
      <div className="absolute -left-10 top-14 h-36 w-56 rounded-full bg-white/60 blur-2xl" />
      <div className="absolute right-4 top-28 h-24 w-40 rounded-full bg-[var(--app-glow)] blur-2xl" />
      <div className="absolute bottom-40 left-8 h-20 w-52 rounded-full border border-white/60 opacity-80" />
    </>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-[var(--app-bg)] bg-[image:var(--app-bg-image)] text-[var(--app-text)]">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <ThemeDecor />
      </div>

      <main className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col px-5 pb-28 pt-[max(22px,env(safe-area-inset-top))]">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
