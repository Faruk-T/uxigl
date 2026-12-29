import React from 'react';
import { GlassLayer, type GlassOptics } from '../liquid-glass/glass-layer';
import { DEFAULT_SURFACE, useGlassSurface } from '../liquid-glass/glass-surface';
import type { ButtonProps } from '../primitives/Button/Button';

const SIZE_METRICS: Record<
  NonNullable<ButtonProps['size']>,
  { dim: number; padding: string; fontSize: string; radius: string }
> = {
  xs: { dim: 28, padding: '4px 10px', fontSize: '0.76rem', radius: 'var(--uxu-radius-sm, 8px)' },
  sm: { dim: 34, padding: '6px 14px', fontSize: '0.83rem', radius: 'var(--uxu-radius-md, 12px)' },
  md: { dim: 40, padding: '8px 18px', fontSize: '0.9rem', radius: 'var(--uxu-radius-md, 12px)' },
  lg: { dim: 48, padding: '10px 24px', fontSize: '0.98rem', radius: 'var(--uxu-radius-lg, 16px)' },
  xl: { dim: 52, padding: '12px 26px', fontSize: '1.02rem', radius: 'var(--uxu-radius-lg, 16px)' },
};

const BRIDGE_BUTTON_OPTICS: GlassOptics = {
  cursorLight: false,
};

const BASE_BUTTON_CLASSES =
  'inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0';

const CLEAR_FALLBACK_CLASSES =
  'border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900';

export const GlassButtonBridge: React.FC<ButtonProps> = ({
  variant = 'filled',
  size = 'md',
  disabled = false,
  loading = false,
  loadingText,
  leadingIcon,
  trailingIcon,
  iconOnly = false,
  fullWidth = false,
  className = '',
  style,
  children,
  onClick,
  type = 'button',
  id,
  'aria-label': ariaLabel,
  toggleable: _toggleable,
  pressed: _pressed,
  defaultPressed: _defaultPressed,
  onPressedChange: _onPressedChange,
  onToggle: _onToggle,
  statusDot: _statusDot,
  collapsible: _collapsible,
  expanded: _expanded,
  defaultExpanded: _defaultExpanded,
  onExpandedChange: _onExpandedChange,
  onExpandChange: _onExpandChange,
  splitAction: _splitAction,
  splitItems: _splitItems,
  onSplitSelect: _onSplitSelect,
  badgeCount,
  liquidGlass: _liquidGlass,
  disableLiquidGlass: _disableLiquidGlass,
  pill = false,
  ...rest
}) => {
  const isTinted =
    variant === 'filled' ||
    variant === 'danger' ||
    variant === 'success' ||
    variant === 'warning' ||
    variant === 'outlined' ||
    variant === 'tonal';
  const material = isTinted ? 'tinted' : 'clear';
  const glassSurface = useGlassSurface(undefined, DEFAULT_SURFACE);
  const metric = SIZE_METRICS[size] ?? SIZE_METRICS.md;

  const variantStyle: React.CSSProperties | undefined =
    variant === 'filled'
      ? {
          backgroundColor: 'var(--uxu-primary, #1d4ed8)',
          color: 'var(--uxu-on-primary, #ffffff)',
        }
      : variant === 'danger'
        ? { backgroundColor: 'var(--uxu-danger, #ef4444)', color: '#ffffff' }
        : variant === 'success'
          ? { backgroundColor: 'var(--uxu-success, #10b981)', color: '#ffffff' }
          : variant === 'warning'
            ? { backgroundColor: 'var(--uxu-warning, #f59e0b)', color: '#ffffff' }
            : variant === 'tonal'
              ? {
                  backgroundColor: 'var(--uxu-primary-container, #dbeafe)',
                  color: 'var(--uxu-on-primary-container, #1e3a8a)',
                  border: '1px solid var(--uxu-border-subtle)',
                }
              : variant === 'outlined'
                ? {
                    backgroundColor: 'var(--uxu-surface-elevated)',
                    color: 'var(--uxu-text-primary)',
                    border: '1px solid var(--uxu-border-strong)',
                  }
                : undefined;

  const mergedClassName = [
    BASE_BUTTON_CLASSES,
    isTinted ? '' : CLEAR_FALLBACK_CLASSES,
    'rounded-[inherit]',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      id={id}
      type={type}
      data-glass-host=""
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: metric.fontSize,
        lineHeight: 1.25,
        borderRadius: pill ? 9999 : metric.radius,
        ...(iconOnly
          ? {
              width: metric.dim,
              minWidth: metric.dim,
              height: metric.dim,
              minHeight: metric.dim,
              padding: 0,
            }
          : {
              minHeight: metric.dim,
              height: metric.dim,
              padding: metric.padding,
            }),
        ...variantStyle,
        ...(fullWidth ? { width: '100%' } : null),
        ...style,
      }}
      className={mergedClassName}
      {...rest}
    >
      <GlassLayer
        material={material}
        surface={material === 'clear' ? glassSurface : undefined}
        pull={false}
        optics={BRIDGE_BUTTON_OPTICS}
        resampleOnHover={false}
      />
      <span
        className="uxu-glass-btn__inner"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: iconOnly ? 0 : 6,
          lineHeight: 1.25,
        }}
      >
        {!loading && leadingIcon}
        {(!iconOnly || loadingText) && (loading && loadingText ? loadingText : children)}
        {iconOnly && !loading && !leadingIcon && children}
        {badgeCount !== undefined && !iconOnly && (
          <span className="uxu-btn__badge">{badgeCount}</span>
        )}
        {!loading && trailingIcon}
      </span>
    </button>
  );
};
