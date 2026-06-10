import type { CreatorPermission } from "@astro/api-contracts";

export const ALL_CREATOR_PERMISSIONS: CreatorPermission[] = [
  "view_dashboard",
  "edit_settings",
  "publish_tenant",
  "view_analytics",
  "view_finance",
  "view_orders",
  "manage_payouts",
  "manage_platform_settings",
  "view_audit_log"
];

export function hasPermission(permissions: CreatorPermission[], required: CreatorPermission) {
  return permissions.includes(required);
}
