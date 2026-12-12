import React from 'react';
import { GlassButton } from '../liquid-glass/glass-button';
import type { ButtonProps } from '../primitives/Button/Button';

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
}) => {
  const material =
    variant === 'filled' ||
    variant === 'danger' ||
    variant === 'success' ||
    variant === 'warning'
      ? 'tinted'
      : 'clear';

  const mappedSize =
    size === 'xs' || size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md';

  return (
    <GlassButton
      id={id}
      type={type}
      material={material}
      size={mappedSize}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      onClick={(e) => onClick?.(e as unknown as React.MouseEvent<HTMLButtonElement>)}
      style={{
        ...(fullWidth ? { width: '100%' } : null),
        ...style,
      }}
      className={className}
    >
      {!loading && leadingIcon}
      {(!iconOnly || loadingText) && (loading && loadingText ? loadingText : children)}
      {iconOnly && !loading && !leadingIcon && children}
      {!loading && trailingIcon}
    </GlassButton>
  );
};
