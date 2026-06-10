import type { CreatorPermission } from "@/config/types";

export const ALL_CREATOR_PERMISSIONS: CreatorPermission[] = [
  "view_overview",
  "view_analytics",
  "view_audience",
  "view_readings",
  "view_finance",
  "manage_settings",
  "manage_integration"
];

export function hasPermission(permissions: CreatorPermission[], required: CreatorPermission) {
  return permissions.includes(required);
}
