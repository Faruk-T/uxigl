'use client'

import type { CSSProperties, ReactNode } from 'react'

export type GlassToneKey = 'success' | 'info' | 'danger' | 'warning' | 'brand'

/** Semantic Apple HIG accent tones shared across Liquid Glass summary/refraction decks. */
export const GLASS_TONE_COLORS: Record<GlassToneKey, string> = {
  success: '#30d158',
  info: '#0a84ff',
  danger: '#ff6b3d',
  warning: '#ffd60a',
  brand: '#bf5af2',
}

const DEFAULT_PILL_COLOURS = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2'] as const

const PILL_MASK_SVG = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>',
)}")`

const PILL_MASK_STYLE: CSSProperties = {
  maskImage: PILL_MASK_SVG,
  WebkitMaskImage: PILL_MASK_SVG,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
}

function PillMarqueeRow({
  colours,
  shift,
  seconds,
  reverse = false,
}: {
  colours: readonly string[]
  shift: number
  seconds: number
  reverse?: boolean
}) {
  if (colours.length === 0) return null
  const pills = [...colours, ...colours].map((_, i) => colours[(i + shift) % colours.length])
  return (
    <div
      data-glass-marquee=""
      className="flex w-max"
      style={
        {
          '--glass-marquee-duration': `${seconds}s`,
          animationDirection: reverse ? 'reverse' : undefined,
        } as CSSProperties
      }
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, i) => (
            <span key={i} className="h-12 w-24 shrink-0 rounded-full" style={{ background: colour }} />
          ))}
        </div>
      ))}
    </div>
  )
}

export type GlassRefractionStageProps = {
  children: ReactNode
  colours?: readonly string[]
  className?: string
  backdropClassName?: string
}

/**
 * Reusable ambient refraction backdrop (two soft-masked pastel pill marquee rows)
 * for `GlassCard` summary decks, matching the official `glass-card-basic.tsx` composition.
 */
export function GlassRefractionStage({
  children,
  colours = DEFAULT_PILL_COLOURS,
  className = '',
  backdropClassName = '',
}: GlassRefractionStageProps) {
  return (
    <div className={`relative overflow-hidden rounded-[22px] ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden dark:opacity-70 ${backdropClassName}`}
        style={PILL_MASK_STYLE}
      >
        <PillMarqueeRow colours={colours} shift={1} seconds={40} />
        <PillMarqueeRow colours={colours} shift={2} seconds={48} reverse />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export type GlassRefractionGlowProps = {
  variant?: 'left' | 'right'
  className?: string
}

const LEFT_GLOWS: readonly { background: string; left?: string; right?: string; top?: string; bottom?: string }[] = [
  { background: '#30d158', left: '-12%', top: '12%' },
  { background: '#ff375f', right: '-10%', top: '16%' },
  { background: '#ff6b3d', left: '-8%', bottom: '8%' },
  { background: '#ffd60a', right: '-6%', bottom: '6%' },
]

const RIGHT_GLOWS: readonly { background: string; left?: string; right?: string; top?: string; bottom?: string }[] = [
  { background: '#ffd60a', left: '-8%', top: '14%' },
  { background: '#bf5af2', left: '34%', top: '12%' },
  { background: '#0a84ff', right: '-8%', top: '16%' },
  { background: '#0a84ff', left: '28%', bottom: '8%' },
  { background: '#ff6b3d', right: '-6%', bottom: '8%' },
]

/** Soft internal pastel refraction halo layer for `GlassCard` surfaces placed over a `GlassRefractionStage`. */
export function GlassRefractionGlow({ variant = 'left', className = '' }: GlassRefractionGlowProps) {
  const spots = variant === 'right' ? RIGHT_GLOWS : LEFT_GLOWS
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit] opacity-35 dark:opacity-20 ${className}`}
      style={{ filter: 'blur(18px) saturate(165%)' }}
    >
      {spots.map((s, i) => (
        <span
          key={i}
          className="absolute h-[54px] w-[112px] rounded-full"
          style={s}
        />
      ))}
    </span>
  )
}

export default GlassRefractionStage
