import type { CreatorSession } from "@/config/types";
import { StatusBadge } from "./StatusBadge";

type AuthStatusBadgeProps = {
  session: CreatorSession;
};

const sessionLabels: Record<CreatorSession["status"], string> = {
  demo: "Демо-сессия",
  authenticated: "Авторизован",
  unauthenticated: "Не выполнен вход",
  expired: "Сессия истекла",
  backend_not_connected: "Backend auth не подключён"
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
