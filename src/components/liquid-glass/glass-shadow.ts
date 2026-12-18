import type { Rgb } from './engine'

export interface SurfaceShadowScale {
  readonly shadow: number
  readonly softness: number
  readonly offset: number
}

const LIGHT_SURFACE_SCALE: SurfaceShadowScale = {
  shadow: 0.32,
  softness: 0.72,
  offset: 0.68,
}

const DARK_SURFACE_SCALE: SurfaceShadowScale = {
  shadow: 1,
  softness: 1,
  offset: 1,
}

/**
 * Computes shadow intensity/softness/offset multipliers based on relative sRGB
 * luminance so light surfaces receive a crisp, subtle shadow without gray haze.
 */
export function lightSurfaceShadowScale(surface: Rgb): SurfaceShadowScale {
  const luminance = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2]
  return luminance > 0.5 ? LIGHT_SURFACE_SCALE : DARK_SURFACE_SCALE
}
