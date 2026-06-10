"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/config/navigation";

function isNavItemActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function CreatorPanelNav() {
  const pathname = usePathname();

  return (
    <div className="space-y-1">
      <p className="px-4 text-xs text-slate-400 lg:hidden">Прокрутите меню →</p>
      <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-3 lg:block lg:space-y-1 lg:overflow-visible lg:px-4 lg:pb-4">
        {navigationItems.map((item) => {
          const active = isNavItemActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition ${
                active ? "bg-ink text-white" : "text-slate-600 hover:bg-white hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
