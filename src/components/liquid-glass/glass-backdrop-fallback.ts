// glass-backdrop-fallback.ts — Guarantees crisp white fallback in Light Mode whenever
// a backdrop WebGL <canvas> buffer is cleared/uncalculated or ancestor backgrounds are translucent.

export type RgbaTuple = [number, number, number, number]

const PROBE_SIZE = 4
let probeCtx: CanvasRenderingContext2D | null | undefined
const retryCounts = new WeakMap<HTMLCanvasElement, number>()
const MAX_STALE_RETRIES = 2

/** Detects whether an element sits inside a Dark Mode scope; defaults strictly to Light (false). */
export function isDarkScope(el: Element | null): boolean {
  for (let cur: Element | null = el; cur; cur = cur.parentElement) {
    const theme = cur.getAttribute('data-iso-theme') ?? cur.getAttribute('data-theme')
    if (theme === 'light') return false
    if (theme === 'dark' || cur.classList.contains('dark')) return true
  }
  if (typeof document === 'undefined') return false
  const root = document.documentElement
  const rootTheme = root.getAttribute('data-theme')
  if (rootTheme === 'light') return false
  if (rootTheme === 'dark' || root.classList.contains('dark')) return true
  return getComputedStyle(root).colorScheme.includes('dark')
}

/**
 * Walks ancestors and alpha-composites translucent background colors over a guaranteed
 * pure white (#ffffff) base in Light Mode (or #0a0f1b in Dark Mode).
 */
export function resolveSurfaceCssColor(
  el: Element | null,
  resolveColor?: (css: string) => RgbaTuple,
): string {
  const dark = isDarkScope(el)
  const layers: string[] = []

  for (let cur = el; cur; cur = cur.parentElement) {
    const bg = getComputedStyle(cur).backgroundColor
    if (!bg || bg === 'transparent' || /rgba\(.*,\s*0\)$/.test(bg) || /\/\s*0\)$/.test(bg)) {
      continue
    }
    layers.push(bg)
    if (!bg.startsWith('rgba(') && !bg.includes('/')) break
  }

  if (!resolveColor) {
    const opaque = layers.find((c) => !c.startsWith('rgba(') && !c.includes('/'))
    return opaque ?? (dark ? 'rgb(10 15 27)' : 'rgb(255 255 255)')
  }

  let base: [number, number, number] = dark ? [10 / 255, 15 / 255, 27 / 255] : [1, 1, 1]
  for (let i = layers.length - 1; i >= 0; i--) {
    const [r, g, b, a] = resolveColor(layers[i])
    if (a <= 0.001) continue
    base = [
      base[0] * (1 - a) + r * a,
      base[1] * (1 - a) + g * a,
      base[2] * (1 - a) + b * a,
    ]
  }
  return `rgb(${Math.round(base[0] * 255)} ${Math.round(base[1] * 255)} ${Math.round(base[2] * 255)})`
}

/**
 * Safely draws a DOM <canvas> into the Liquid Glass snapshot context.
 * If the canvas cannot be read or returns a cleared/unrendered black WebGL buffer in Light Mode,
 * fills `#ffffff` (pure white) instead of `#000000` so frosted/hybrid glass never turns gray.
 */
export function drawCanvasWithLightFallback(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  box: { x: number; y: number; w: number; h: number },
  onStale?: () => void,
): void {
  const dark = isDarkScope(canvas)
  const paintLightWhiteFallback = () => {
    if (!dark) {
      ctx.save()
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(box.x, box.y, box.w, box.h)
      ctx.restore()
    }
  }

  if (!canvas.width || !canvas.height) {
    paintLightWhiteFallback()
    return
  }

  if (probeCtx === undefined) {
    const p = document.createElement('canvas')
    p.width = PROBE_SIZE
    p.height = PROBE_SIZE
    probeCtx = p.getContext('2d', { willReadFrequently: true })
  }
  if (!probeCtx) {
    paintLightWhiteFallback()
    return
  }

  let data: Uint8ClampedArray
  try {
    probeCtx.clearRect(0, 0, PROBE_SIZE, PROBE_SIZE)
    probeCtx.drawImage(canvas, 0, 0, PROBE_SIZE, PROBE_SIZE)
    data = probeCtx.getImageData(0, 0, PROBE_SIZE, PROBE_SIZE).data
  } catch {
    paintLightWhiteFallback()
    return
  }

  let maxAlpha = 0
  let maxChannel = 0
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > maxAlpha) maxAlpha = data[i + 3]
    const ch = Math.max(data[i], data[i + 1], data[i + 2])
    if (ch > maxChannel) maxChannel = ch
  }

  const isEmptyBuffer = maxAlpha === 0
  const isClearedBlackInLightMode =
    !dark && maxChannel === 0 && !canvas.hasAttribute('data-glass-allow-black')

  if (isEmptyBuffer || isClearedBlackInLightMode) {
    paintLightWhiteFallback()
    if (onStale) {
      const tries = retryCounts.get(canvas) ?? 0
      if (tries < MAX_STALE_RETRIES) {
        retryCounts.set(canvas, tries + 1)
        requestAnimationFrame(() => onStale())
      }
    }
    return
  }

  retryCounts.delete(canvas)
  ctx.drawImage(canvas, box.x, box.y, box.w, box.h)
}
