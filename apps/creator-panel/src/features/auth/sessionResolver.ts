import { isBackendAuthMode } from "@/config/env";
import { apiAuthRepository } from "./apiAuthRepository";
import type { AuthRepository } from "./authRepository";
import { demoAuthRepository } from "./demoAuthRepository";

export const authRepository: AuthRepository = isBackendAuthMode() ? apiAuthRepository : demoAuthRepository;
