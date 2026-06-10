import type { ReactNode } from "react";
import { StatusBadge } from "./StatusBadge";

type CreatorPanelHeaderProps = {
  title: string;
  description?: string;
  badgeLabel?: string;
  badgeTone?: "good" | "warning" | "muted" | "danger";
  badges?: Array<{ label: string; tone?: "good" | "warning" | "muted" | "danger" }>;
  children?: ReactNode;
};

export function CreatorPanelHeader({
  title,
  description,
  badgeLabel,
  badgeTone = "muted",
  badges,
  children
}: CreatorPanelHeaderProps) {
  const statusBadges = badges ?? (badgeLabel ? [{ label: badgeLabel, tone: badgeTone }] : []);

  return (
    <div className="space-y-3">
      <div>
        <h1 className="text-2xl font-semibold text-ink">{title}</h1>
        {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
      </div>
      {statusBadges.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {statusBadges.map((badge) => (
            <StatusBadge key={badge.label} label={badge.label} tone={badge.tone ?? "muted"} />
          ))}
        </div>
      ) : null}
      {children}
    </div>
  );
}
