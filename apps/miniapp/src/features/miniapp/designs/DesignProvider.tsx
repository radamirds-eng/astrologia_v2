"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { applyDesignTokens } from "./applyDesignTokens";
import { defaultMiniAppDesignId, getMiniAppDesign } from "./registry";
import type { MiniAppDesign } from "./types";
import { getResolvedDesignId, setDesignPreviewId } from "../runtime";

type DesignContextValue = {
  design: MiniAppDesign;
  setDesignId: (designId: string | null) => void;
};

const DesignContext = createContext<DesignContextValue | null>(null);

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const [designId, setDesignIdState] = useState(defaultMiniAppDesignId);
  const design = useMemo(() => getMiniAppDesign(designId), [designId]);

  useEffect(() => {
    setDesignIdState(getResolvedDesignId());
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.miniappDesignId = design.id;
    applyDesignTokens(root, design.tokens);
  }, [design]);

  function setDesignId(nextDesignId: string | null) {
    const resolved = getMiniAppDesign(nextDesignId).id;
    setDesignIdState(resolved);
    setDesignPreviewId(nextDesignId);
  }

  return <DesignContext.Provider value={{ design, setDesignId }}>{children}</DesignContext.Provider>;
}

export function useMiniAppDesign() {
  const value = useContext(DesignContext);

  if (!value) {
    throw new Error("useMiniAppDesign must be used inside DesignProvider");
  }

  return value;
}
