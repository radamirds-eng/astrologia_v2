import { wireframeCopy } from "./wireframe/copy";
import { wireframeLayout } from "./wireframe/layout";
import { wireframeDesign } from "./wireframe/tokens";
import type { MiniAppDesign } from "./types";

export const miniAppDesigns: MiniAppDesign[] = [
  {
    ...wireframeDesign,
    copy: wireframeCopy,
    layout: wireframeLayout
  }
];

export const defaultMiniAppDesignId = "wireframe";

export function getMiniAppDesign(designId?: string | null) {
  return miniAppDesigns.find((design) => design.id === designId) ?? miniAppDesigns[0];
}
