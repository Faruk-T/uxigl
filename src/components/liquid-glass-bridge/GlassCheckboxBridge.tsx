import React from 'react';
import { Checkbox as LiquidCheckbox } from '../liquid-glass/controls/Checkbox';
import type { CheckboxProps } from '../primitives/Checkbox/Checkbox';

export const GlassCheckboxBridge: React.FC<CheckboxProps> = ({
  id,
  className = '',
  style,
  value,
  onChange,
  label,
  'aria-label': ariaLabel,
  description,
  helperText,
  disabled = false,
  size = 'md',
  name,
  'data-testid': dataTestId,
}) => {
  const hasVisibleLabel =
    typeof label === 'string' ? label.trim().length > 0 : Boolean(label);
  const subText = description ?? helperText;
  const hasSubText =
    typeof subText === 'string' ? subText.trim().length > 0 : Boolean(subText);
  const accessibleLabel =
    ariaLabel ??
    (typeof label === 'string' && label.trim().length > 0 ? label.trim() : undefined);
  const liquidSize: 'sm' | 'md' | 'lg' =
    size === 'xs' || size === 'sm' ? 'sm' : size === 'lg' || size === 'xl' ? 'lg' : 'md';

  return (
    <div
      id={id}
      data-testid={dataTestId}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        opacity: disabled ? 0.5 : 1,
        pointerEvents: disabled ? 'none' : undefined,
        ...style,
      }}
    >
      <LiquidCheckbox
        checked={Boolean(value)}
        onChange={onChange}
        label=""
        disabled={disabled}
        size={liquidSize}
        name={name}
        aria-label={accessibleLabel}
      />
      {(hasVisibleLabel || hasSubText) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {hasVisibleLabel && <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>}
          {hasSubText && (
            <span style={{ fontSize: 12, opacity: 0.7 }}>{subText}</span>
          )}
        </div>
      )}
    </div>
  );
};
