import type { CreatorSession } from "@/config/types";
import { ok, type DataResult } from "@/features/result";
import { ALL_CREATOR_PERMISSIONS } from "./permissions";
import type { AuthRepository } from "./authRepository";

const demoSession: CreatorSession = {
  status: "demo",
  creatorId: "creator_demo_001",
  displayName: "Luna Astro",
  email: "demo@creator.local",
  role: "owner",
  permissions: ALL_CREATOR_PERMISSIONS,
  issuedAt: new Date(0).toISOString(),
  source: "demo"
};

export const demoAuthRepository: AuthRepository = {
  async getCurrentSession() {
    return ok(demoSession);
  },
  async getRequiredSession() {
    return ok(demoSession);
  },
  async logout(): Promise<DataResult<void>> {
    return ok(undefined);
  }
};
