import { fetchJson } from "./client";

type MiniAppReadinessFeatures = {
  generation: boolean;
  real_astro_engine: boolean;
  mock_ai: boolean;
  openai_ai: boolean;
  json_storage: boolean;
  payments: boolean;
  telegram_runtime: boolean;
};

type MiniAppReadinessResponse = {
  status: string;
  api_version: string;
  features: MiniAppReadinessFeatures;
};

export async function fetchMiniAppReadiness(): Promise<MiniAppReadinessResponse> {
  return fetchJson<MiniAppReadinessResponse>("/api/miniapp/readiness");
}
