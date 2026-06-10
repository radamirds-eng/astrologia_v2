import type { CreatorSession } from "@/config/types";
import { StatusBadge } from "./StatusBadge";

type AuthStatusBadgeProps = {
  session: CreatorSession;
};

const sessionLabels: Record<CreatorSession["status"], string> = {
  demo: "Demo session",
  authenticated: "Authenticated",
  unauthenticated: "Not signed in",
  expired: "Session expired",
  backend_not_connected: "Backend auth not connected"
};

const sessionTones: Record<CreatorSession["status"], "good" | "warning" | "muted" | "danger"> = {
  demo: "muted",
  authenticated: "good",
  unauthenticated: "warning",
  expired: "danger",
  backend_not_connected: "warning"
};

export function AuthStatusBadge({ session }: AuthStatusBadgeProps) {
  return <StatusBadge label={sessionLabels[session.status]} tone={sessionTones[session.status]} />;
}
