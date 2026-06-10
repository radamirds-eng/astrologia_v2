export type DataSource = "demo" | "api";
export type AnalyticsSource = "demo" | "api";

export function getDataSource(): DataSource {
  const value = process.env.NEXT_PUBLIC_DATA_SOURCE;
  if (value === "api") {
    return "api";
  }
  return "demo";
}

export function getAnalyticsSource(): AnalyticsSource {
  const value = process.env.NEXT_PUBLIC_ANALYTICS_SOURCE;
  if (value === "api") {
    return "api";
  }
  return "demo";
}

export function getApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");
}
