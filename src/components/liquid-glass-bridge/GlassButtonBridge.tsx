import React from 'react';
import { GlassButton } from '../liquid-glass/glass-button';
import type { GlassOptics } from '../liquid-glass/glass-layer';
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
  const material =
    variant === 'filled' ||
    variant === 'danger' ||
    variant === 'success' ||
    variant === 'warning' ||
    variant === 'outlined' ||
    variant === 'tonal'
      ? 'tinted'
      : 'clear';

  const mappedSize =
    size === 'xs' || size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md';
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

  return (
    <GlassButton
      id={id}
      type={type}
      material={material}
      size={mappedSize}
      pull={false}
      optics={BRIDGE_BUTTON_OPTICS}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      onClick={(e) => onClick?.(e as unknown as React.MouseEvent<HTMLButtonElement>)}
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
      className={`rounded-[inherit] ${className}`.trim()}
      {...(rest as Record<string, unknown>)}
    >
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
    </GlassButton>
  );
};
