"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { appConfig } from "@/config/app";

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-[430px] px-3 pb-[max(10px,env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-5 rounded-[var(--app-nav-radius)] border border-[var(--app-border)] bg-[var(--app-surface)] p-2 shadow-[var(--app-nav-shadow)] backdrop-blur-xl">
        {appConfig.navItems.map((item) => {
          const active = isActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-12 items-center justify-center rounded-[var(--app-nav-item-radius)] px-1 text-center text-[11px] font-semibold transition ${
                active
                  ? "bg-[var(--app-button-bg)] text-[var(--app-accent-text)] shadow-[var(--app-button-shadow)]"
                  : "text-[var(--app-muted)]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
