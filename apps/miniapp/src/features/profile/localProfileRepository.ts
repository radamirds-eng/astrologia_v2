"use client";

import { defaultThemeId } from "@/config/themes";
import type { BirthData, TelegramLaunchContext, UserProfile } from "@/config/types";
import { readJson, writeJson } from "@/lib/storage";
import type { ProfileRepository } from "./profileRepository";

const profileKey = "astro-reading.profile";
const themeKey = "astro-reading.theme";

function now() {
  return new Date().toISOString();
}

function getStoredThemeId() {
  return readJson<string>(themeKey, defaultThemeId);
}

function defaultProfile(): UserProfile {
  const createdAt = now();
  return {
    id: "guest",
    contactMethod: "none",
    selectedThemeId: getStoredThemeId(),
    notificationsEnabled: false,
    source: "web",
    createdAt,
    updatedAt: createdAt
  };
}

export const localProfileRepository: ProfileRepository = {
  getProfile() {
    const profile = readJson<UserProfile>(profileKey, defaultProfile());
    return {
      ...defaultProfile(),
      ...profile,
      selectedThemeId: getStoredThemeId()
    };
  },

  updateProfile(partial) {
    const profile = this.getProfile();
    const updated = { ...profile, ...partial, updatedAt: now() };
    writeJson(profileKey, updated);
    return updated;
  },

  saveBirthData(birthData: BirthData) {
    return this.updateProfile({ birthData, displayName: birthData.name });
  },

  updateTelegramContext(context: TelegramLaunchContext) {
    const profile = this.getProfile();
    return this.updateProfile({
      source: context.source,
      telegram: context.user,
      contactMethod: context.isTelegram ? "telegram" : profile.contactMethod
    });
  },

  setNotificationPreference(enabled: boolean) {
    return this.updateProfile({ notificationsEnabled: enabled });
  }
};
