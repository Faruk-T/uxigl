import React from 'react';
import { Switch as LiquidSwitch } from '../liquid-glass/controls/Switch';
import type { SwitchProps } from '../primitives/Switch/Switch';

export const GlassSwitchBridge: React.FC<SwitchProps> = ({
  id,
  className = '',
  style,
  value,
  onChange,
  label,
  description,
  helperText,
  errorText,
  disabled = false,
  size = 'md',
}) => {
  return (
    <div
      className={`uxu-switch-row uxu-switch-row--${size} ${disabled ? 'uxu-switch-row--disabled' : ''} ${className}`}
      style={style}
    >
      {(label || description || helperText || errorText) && (
        <div className="uxu-switch-row__text">
          {label && (
            <label htmlFor={id} className="uxu-switch-row__label">
              {label}
            </label>
          )}
          {(description || helperText || errorText) && (
            <span className="uxu-switch-row__desc">
              {errorText ?? description ?? helperText}
            </span>
          )}
        </div>
      )}
      <LiquidSwitch
        checked={value}
        onChange={onChange}
        disabled={disabled}
      />
    </div>
  );
};
