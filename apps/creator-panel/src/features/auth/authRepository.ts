import type { CreatorSession } from "@/config/types";
import type { DataResult } from "@/features/result";

export type AuthRepository = {
  getCurrentSession(): Promise<DataResult<CreatorSession>>;
  getRequiredSession(): Promise<DataResult<CreatorSession>>;
  logout(): Promise<DataResult<void>>;
};
