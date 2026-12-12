import React from 'react';
import { Checkbox as LiquidCheckbox } from '../liquid-glass/controls/Checkbox';
import type { CheckboxProps } from '../primitives/Checkbox/Checkbox';

export const GlassCheckboxBridge: React.FC<CheckboxProps> = ({
  className = '',
  style,
  value,
  onChange,
  label,
  description,
  disabled = false,
}) => {
  return (
    <div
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
        disabled={disabled}
      />
      {(label || description) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {label && <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>}
          {description && (
            <span style={{ fontSize: 12, opacity: 0.7 }}>{description}</span>
          )}
        </div>
      )}
    </div>
  );
};
