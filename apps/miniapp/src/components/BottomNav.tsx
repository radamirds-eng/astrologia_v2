"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function BottomNav() {
  const pathname = usePathname();
  const navItems = [
    { href: "/", label: "Главная" },
    { href: "/reports", label: "Разборы" },
    { href: "/my-reports", label: "Мои отчёты" },
    { href: "/profile", label: "Профиль" }
  ];

  return (
    <nav className="wireframe-bottom-nav">
      <div className="wireframe-bottom-nav-inner">
        {navItems.map((item) => {
          const active = isActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={active ? "wireframe-nav-item active" : "wireframe-nav-item"}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
