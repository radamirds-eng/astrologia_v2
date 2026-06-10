export type RuntimeSource = "demo" | "api";

export function getRuntimeSource(): RuntimeSource {
  return process.env.NEXT_PUBLIC_RUNTIME_SOURCE === "api" ? "api" : "demo";
}

export function getTenantSlug(): string {
  return process.env.NEXT_PUBLIC_TENANT_SLUG || "demo-astrologer";
}
