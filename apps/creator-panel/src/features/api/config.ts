export type CreatorDataSource = "demo" | "api";

export function getCreatorDataSource(): CreatorDataSource {
  return process.env.NEXT_PUBLIC_CREATOR_DATA_SOURCE === "api" ? "api" : "demo";
}

export function getApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");
}

export function isCreatorApiDataSource(): boolean {
  return getCreatorDataSource() === "api";
}
