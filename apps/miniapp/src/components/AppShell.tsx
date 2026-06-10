"use client";

import { usePathname } from "next/navigation";
import { BottomNav } from "./BottomNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideNav = pathname.startsWith("/flow/") || pathname === "/profile/balance" || pathname === "/errors";

  return (
    <div className="wireframe-app">
      <main className={hideNav ? "wireframe-shell wireframe-shell-no-nav" : "wireframe-shell"}>{children}</main>
      {hideNav ? null : <BottomNav />}
    </div>
  );
}
