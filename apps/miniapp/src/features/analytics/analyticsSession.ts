const ANALYTICS_SESSION_KEY = "astroguide-miniapp.analytics-session";

export function getAnonymousSessionId(): string {
  if (typeof window === "undefined") {
    return "anon_server";
  }

  const existing = window.localStorage.getItem(ANALYTICS_SESSION_KEY);
  if (existing) {
    return existing;
  }

  const sessionId = `anon_${crypto.randomUUID()}`;
  window.localStorage.setItem(ANALYTICS_SESSION_KEY, sessionId);
  return sessionId;
}
