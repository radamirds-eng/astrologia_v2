import { cosmicEditorialCopy, cosmicEditorialDesign, cosmicEditorialLayout } from "./cosmic_editorial";
import { darkFeminineLuxuryCopy, darkFeminineLuxuryDesign, darkFeminineLuxuryLayout } from "./dark_feminine_luxury";
import { lunarAlchemyCopy, lunarAlchemyDesign, lunarAlchemyLayout } from "./lunar_alchemy";
import { skyClarityModernCopy, skyClarityModernDesign, skyClarityModernLayout } from "./sky_clarity_modern";
import { softPinkFeminineCopy, softPinkFeminineDesign, softPinkFeminineLayout } from "./soft_pink_feminine";
import { wireframeCopy } from "./wireframe/copy";
import { wireframeLayout } from "./wireframe/layout";
import { wireframeDesign } from "./wireframe/tokens";
import type { MiniAppDesign } from "./types";

export const miniAppDesigns: MiniAppDesign[] = [
  {
    ...wireframeDesign,
    copy: wireframeCopy,
    layout: wireframeLayout
  },
  {
    ...cosmicEditorialDesign,
    copy: cosmicEditorialCopy,
    layout: cosmicEditorialLayout
  },
  {
    ...darkFeminineLuxuryDesign,
    copy: darkFeminineLuxuryCopy,
    layout: darkFeminineLuxuryLayout
  },
  {
    ...softPinkFeminineDesign,
    copy: softPinkFeminineCopy,
    layout: softPinkFeminineLayout
  },
  {
    ...lunarAlchemyDesign,
    copy: lunarAlchemyCopy,
    layout: lunarAlchemyLayout
  },
  {
    ...skyClarityModernDesign,
    copy: skyClarityModernCopy,
    layout: skyClarityModernLayout
  }
];

export const defaultMiniAppDesignId = "wireframe";

export function getMiniAppDesign(designId?: string | null) {
  return miniAppDesigns.find((design) => design.id === designId) ?? miniAppDesigns[0];
}
