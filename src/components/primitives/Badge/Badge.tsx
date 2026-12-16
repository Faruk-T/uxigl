import React, { Suspense, lazy } from 'react';
import { useLiquidGlassActive } from '../../../providers/LiquidGlassContext';

const LazyGlassBadgeBridge = lazy(() =>
  import('../../liquid-glass-bridge/GlassBadgeBridge').then((m) => ({
    default: m.GlassBadgeBridge,
  }))
);
import type {
  IconSlotProps,
  IdentifiableProps,
  SizableProps,
  TonalProps,
} from '../../../core/contracts/ComponentContracts';

/**
 * ============================================================================
 * uxiGL PRIMITIVE — BADGE
 * ============================================================================
 * Status & count indicators with optional live pulsing indicator.
 */

export type BadgeVariant = 'tonal' | 'filled' | 'glass' | 'outlined';

export interface BadgeProps
  extends IdentifiableProps,
    SizableProps,
    TonalProps,
    IconSlotProps {
  variant?: BadgeVariant;
  pulse?: boolean;
  pill?: boolean;
  /**
   * Explicit opt-in to render the animated Liquid Glass marquee badge (`<GlassBadge>`).
   * Standard `<Badge>` always renders as a crisp, static, non-wrapping pill across all
   * themes and shells even when LiquidGlass is active.
   */
  marquee?: boolean;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  id,
  className = '',
  style,
  variant = 'tonal',
  tone = 'primary',
  size = 'md',
  pulse = false,
  pill = true,
  marquee = false,
  leadingIcon,
  trailingIcon,
  children,
  'data-testid': dataTestId,
}) => {
  const classes = [
    'uxu-badge',
    `uxu-badge--${variant}`,
    `uxu-badge--${tone}`,
    `uxu-badge--${size}`,
    pill ? 'uxu-badge--pill' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isLiquidGlassActive = useLiquidGlassActive();

  const standardBadge = (
    <span
      id={id}
      data-testid={dataTestId}
      className={classes}
      style={{ whiteSpace: 'nowrap', flexShrink: 0, ...style }}
    >
      {pulse && <span className="uxu-badge__pulse-dot" aria-hidden="true" />}
      {leadingIcon && (
        <span className="uxu-badge__icon">{leadingIcon}</span>
      )}
      <span className="uxu-badge__label">{children}</span>
      {trailingIcon && (
        <span className="uxu-badge__icon">{trailingIcon}</span>
      )}
    </span>
  );

  if (marquee && isLiquidGlassActive && !pulse && !leadingIcon && !trailingIcon) {
    return (
      <Suspense fallback={standardBadge}>
        <LazyGlassBadgeBridge
          id={id}
          data-testid={dataTestId}
          className={className}
          style={style}
          variant={variant}
          tone={tone}
          size={size}
          pill={pill}
          marquee={marquee}
        >
          {children}
        </LazyGlassBadgeBridge>
      </Suspense>
    );
  }

  return standardBadge;
};
