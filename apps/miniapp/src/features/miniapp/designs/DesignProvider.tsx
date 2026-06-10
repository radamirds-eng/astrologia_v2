"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getSelectedDesignId, setSelectedDesignId } from "@/lib/appStorage";
import { applyDesignTokens } from "./applyDesignTokens";
import { defaultMiniAppDesignId, getMiniAppDesign, miniAppDesigns } from "./registry";
import type { MiniAppDesign } from "./types";

type DesignContextValue = {
  design: MiniAppDesign;
  designs: MiniAppDesign[];
  setDesignId: (designId: string) => void;
};

const DesignContext = createContext<DesignContextValue | null>(null);

function resolveInitialDesignId() {
  if (typeof window === "undefined") {
    return defaultMiniAppDesignId;
  }

  const queryDesignId = new URLSearchParams(window.location.search).get("design");
  if (queryDesignId) {
    return queryDesignId;
  }

  return getSelectedDesignId();
}

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const [designId, setDesignIdState] = useState(defaultMiniAppDesignId);
  const design = useMemo(() => getMiniAppDesign(designId), [designId]);

  useEffect(() => {
    const resolvedDesignId = resolveInitialDesignId();
    setDesignIdState(getMiniAppDesign(resolvedDesignId).id);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.miniappDesign = design.id;
    applyDesignTokens(root, design.tokens);
  }, [design]);

  function setDesignId(nextDesignId: string) {
    const safeDesignId = getMiniAppDesign(nextDesignId).id;
    setDesignIdState(safeDesignId);
    setSelectedDesignId(safeDesignId);
  }

  return <DesignContext.Provider value={{ design, designs: miniAppDesigns, setDesignId }}>{children}</DesignContext.Provider>;
}

export function useMiniAppDesign() {
  const value = useContext(DesignContext);

  if (!value) {
    throw new Error("useMiniAppDesign must be used inside DesignProvider");
  }

  return value;
}
