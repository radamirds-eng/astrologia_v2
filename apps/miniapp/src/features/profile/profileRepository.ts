import type { BirthData, TelegramLaunchContext, UserProfile } from "@/config/types";

export type ProfileRepository = {
  getProfile(): UserProfile;
  updateProfile(partial: Partial<UserProfile>): UserProfile;
  saveBirthData(birthData: BirthData): UserProfile;
  updateTelegramContext(context: TelegramLaunchContext): UserProfile;
  setNotificationPreference(enabled: boolean): UserProfile;
};
