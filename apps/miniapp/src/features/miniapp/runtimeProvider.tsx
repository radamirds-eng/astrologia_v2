"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/features/analytics/analyticsClient";
import { fetchPublicTenantRuntime } from "@/features/api/publicRuntimeApi";
import { isMiniAppApiError } from "@/features/api/errors";
import {
  hydrateTenantPreviewFromUrl,
  hasActiveTenantPreview,
  setTenantRuntimeConfig
} from "./runtime";
import { getRuntimeSource, getTenantSlug } from "./runtimeSource";

type RuntimeStatus = "loading" | "ready" | "unavailable";

type RuntimeContextValue = {
  status: RuntimeStatus;
  unavailableMessage: string | null;
};

const RuntimeContext = createContext<RuntimeContextValue | null>(null);

function getRuntimeUnavailableMessage(error: unknown): string {
  if (isMiniAppApiError(error) && error.apiError?.error_code === "TENANT_PUBLISHED_CONFIG_NOT_FOUND") {
    return "Настройки приложения пока не опубликованы.";
  }

  return "Приложение временно недоступно. Попробуйте позже.";
}

async function bootstrapRuntimeConfig(): Promise<{ status: RuntimeStatus; message: string | null }> {
  if (hasActiveTenantPreview()) {
    hydrateTenantPreviewFromUrl();
    return { status: "ready", message: null };
  }

  if (getRuntimeSource() === "api") {
    try {
      const response = await fetchPublicTenantRuntime(getTenantSlug());
      setTenantRuntimeConfig(response.config);
      return { status: "ready", message: null };
    } catch (error) {
      console.error("Failed to load public tenant runtime config", error);
      return { status: "unavailable", message: getRuntimeUnavailableMessage(error) };
    }
  }

  hydrateTenantPreviewFromUrl();
  return { status: "ready", message: null };
}

export function RuntimeProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<RuntimeStatus>("loading");
  const [unavailableMessage, setUnavailableMessage] = useState<string | null>(null);
  const appOpenTrackedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    void bootstrapRuntimeConfig().then((result) => {
      if (cancelled) {
        return;
      }

      setStatus(result.status);
      setUnavailableMessage(result.message);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (status !== "ready" || appOpenTrackedRef.current) {
      return;
    }

    appOpenTrackedRef.current = true;
    trackEvent({ eventName: "app_open" });
  }, [status]);

  if (status === "loading") {
    return (
      <div className="wireframe-app">
        <main className="wireframe-shell wireframe-shell-no-nav">
          <div className="wireframe-page">
            <div className="wireframe-content">
              <p className="wireframe-page-subtitle">Загружаем настройки приложения…</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (status === "unavailable") {
    return (
      <div className="wireframe-app">
        <main className="wireframe-shell wireframe-shell-no-nav">
          <div className="wireframe-page">
            <div className="wireframe-content">
              <h1 className="wireframe-page-title">Приложение недоступно</h1>
              <p className="wireframe-page-subtitle">{unavailableMessage}</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <RuntimeContext.Provider value={{ status, unavailableMessage }}>
      {children}
    </RuntimeContext.Provider>
  );
}

export function useRuntimeReady() {
  const value = useContext(RuntimeContext);

  if (!value) {
    throw new Error("useRuntimeReady must be used inside RuntimeProvider");
  }

  return value.status === "ready";
}
