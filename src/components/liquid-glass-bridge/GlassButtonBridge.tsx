import React from 'react';
import { GlassButton } from '../liquid-glass/glass-button';
import type { GlassOptics } from '../liquid-glass/glass-layer';
import type { ButtonProps } from '../primitives/Button/Button';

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
      optics={BRIDGE_BUTTON_OPTICS}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      onClick={(e) => onClick?.(e as unknown as React.MouseEvent<HTMLButtonElement>)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        ...variantStyle,
        ...(pill ? { borderRadius: 9999 } : null),
        ...(fullWidth ? { width: '100%' } : null),
        ...style,
      }}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {!loading && leadingIcon}
      {(!iconOnly || loadingText) && (loading && loadingText ? loadingText : children)}
      {iconOnly && !loading && !leadingIcon && children}
      {badgeCount !== undefined && !iconOnly && (
        <span className="uxu-btn__badge">{badgeCount}</span>
      )}
      {!loading && trailingIcon}
    </GlassButton>
  );
};
