import React from 'react';
import {
  GlassLayer,
  type GlassMaterial,
  type GlassOptics,
} from '../../../../components/liquid-glass/glass-layer';

/**
 * Shared optics for static/floating IsoGL HUD capsules (dock, palette, top HUD, menus).
 * Keeps idle GPU/CPU cost at zero over the live WebGL isometric map.
 */
export const ISO_GLASS_CAPSULE_OPTICS: GlassOptics = {
  pointerLight: false,
  cursorLight: false,
};

/**
 * Shared optics for interactive IsoGL buttons & pills.
 * Responds to hover/press spring physics without continuous mouse-move redraws.
 */
export const ISO_GLASS_CONTROL_OPTICS: GlassOptics = {
  cursorLight: false,
};

export interface IsoGlassCapsuleLayerProps {
  floating?: boolean;
  swell?: boolean;
}

/**
 * First-child Liquid Glass v4 Hybrid Frost surface for floating IsoGL panels.
 * Automatically becomes a zero-overhead no-op when WebGL2 or Quality Mode is off.
 */
export const IsoGlassCapsuleLayer: React.FC<IsoGlassCapsuleLayerProps> = ({
  floating = true,
  swell = false,
}) => (
  <GlassLayer
    surface="hybrid"
    floating={floating}
    swell={swell}
    pull={false}
    optics={ISO_GLASS_CAPSULE_OPTICS}
  />
);

export interface IsoGlassControlLayerProps {
  material?: GlassMaterial;
  pull?: boolean;
}

/**
 * First-child Liquid Glass v4 interactive layer for IsoGL buttons and active pills.
 */
export const IsoGlassControlLayer: React.FC<IsoGlassControlLayerProps> = ({
  material = 'clear',
  pull = false,
}) => (
  <GlassLayer
    material={material}
    surface={material === 'clear' ? 'hybrid' : undefined}
    pull={pull}
    optics={ISO_GLASS_CONTROL_OPTICS}
  />
);
