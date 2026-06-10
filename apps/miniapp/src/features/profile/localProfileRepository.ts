"use client";

import type { BirthData, TelegramLaunchContext, UserProfile } from "@/config/types";
import { defaultMiniAppDesignId } from "@/features/miniapp/designs/registry";
import { readJson, writeJson } from "@/lib/storage";
import type { ProfileRepository } from "./profileRepository";

const profileKey = "astro-reading.profile";
const designKey = "astro-reading.miniapp-design";

function now() {
  return new Date().toISOString();
}

function getStoredDesignId() {
  return readJson<string>(designKey, defaultMiniAppDesignId);
}

function defaultProfile(): UserProfile {
  const createdAt = now();
  return {
    id: "guest",
    contactMethod: "none",
    selectedDesignId: getStoredDesignId(),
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
      selectedDesignId: getStoredDesignId()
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
