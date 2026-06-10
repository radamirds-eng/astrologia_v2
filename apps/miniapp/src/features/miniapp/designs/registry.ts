import { wireframeDesign } from "./wireframe/tokens";
import type { MiniAppDesign } from "./types";

export const defaultMiniAppDesignId = "wireframe";

export const miniAppDesigns: MiniAppDesign[] = [wireframeDesign];

export function getMiniAppDesign(designId?: string | null) {
  return miniAppDesigns.find((design) => design.id === designId) ?? miniAppDesigns[0];
}
