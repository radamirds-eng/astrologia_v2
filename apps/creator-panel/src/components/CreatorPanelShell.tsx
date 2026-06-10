import type { ReactNode } from "react";
import type { CreatorPermission, CreatorSession, DateRangeKey } from "@/config/types";
import { creatorRepository } from "@/features/dataSource";
import { authRepository } from "@/features/auth/sessionResolver";
import { hasPermission } from "@/features/auth/permissions";
import { AccessState } from "./AccessState";
import { CreatorPanelNav } from "./CreatorPanelNav";
import { TopBar } from "./TopBar";

type CreatorPanelShellProps = {
  children: ReactNode;
  dateRange: DateRangeKey;
  requiredPermission?: CreatorPermission;
};

export async function CreatorPanelShell({ children, dateRange, requiredPermission }: CreatorPanelShellProps) {
  const sessionResult = await authRepository.getCurrentSession();
  const session = sessionResult.ok
    ? sessionResult.data
    : ({
        status: "backend_not_connected",
        role: "support",
        permissions: [],
        source: "backend"
      } satisfies CreatorSession);

  const profileResult = await creatorRepository.getProfile();
  const profile = profileResult.ok
    ? profileResult.data
    : {
        displayName: session.displayName ?? "Креатор",
        brandName: "Astro Creator Panel",
        appName: "Панель управления"
      };

  const creatorName = session.displayName ?? profile.displayName;

  let mainContent: ReactNode = children;

  if (session.status === "unauthenticated" || session.status === "expired") {
    mainContent = <AccessState type="login" />;
  } else if (session.status === "backend_not_connected") {
    mainContent = <AccessState type="backend-auth" />;
  } else if (requiredPermission && !hasPermission(session.permissions, requiredPermission)) {
    mainContent = <AccessState type="no-access" permission={requiredPermission} />;
  }

  return (
    <div className="min-h-screen bg-panel lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-panel lg:border-b-0 lg:border-r">
        <div className="px-4 py-4 lg:px-5 lg:py-5">
          <p className="text-sm font-semibold text-ink">{profile.brandName}</p>
          <p className="mt-1 text-xs text-slate-500">{profile.appName}</p>
        </div>
        <CreatorPanelNav />
      </aside>
      <div className="min-w-0">
        <TopBar creatorName={creatorName} dateRange={dateRange} session={session} />
        <main className="mx-auto max-w-7xl px-4 py-6 pb-24 lg:px-8 lg:pb-6">{mainContent}</main>
      </div>
    </div>
  );
}
