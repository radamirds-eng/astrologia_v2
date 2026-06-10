import { appEnv, isApiDataSource } from "@/config/env";
import { StatusBadge } from "./StatusBadge";

export function DataSourceBadge() {
  const backendNotConnected = isApiDataSource() && !appEnv.apiBaseUrl;
  const label = backendNotConnected ? "Backend not connected" : isApiDataSource() ? "API data" : "Demo data";
  const tone = backendNotConnected ? "warning" : isApiDataSource() ? "good" : "muted";

  return <StatusBadge label={label} tone={tone} />;
}
