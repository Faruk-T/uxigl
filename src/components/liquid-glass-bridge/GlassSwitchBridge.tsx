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
  'aria-label': ariaLabel,
  description,
  helperText,
  errorText,
  disabled = false,
  size = 'md',
  name,
  'data-testid': dataTestId,
}) => {
  const hasVisibleLabel =
    typeof label === 'string' ? label.trim().length > 0 : Boolean(label);
  const subText = errorText ?? description ?? helperText;
  const hasSubText =
    typeof subText === 'string' ? subText.trim().length > 0 : Boolean(subText);
  const accessibleLabel =
    ariaLabel ??
    (typeof label === 'string' && label.trim().length > 0 ? label.trim() : undefined);
  const liquidSize: 'sm' | 'md' | 'lg' =
    size === 'xs' || size === 'sm' ? 'sm' : size === 'lg' || size === 'xl' ? 'lg' : 'md';

  return (
    <div
      data-testid={dataTestId}
      className={`uxu-switch-row uxu-switch-row--${size} ${disabled ? 'uxu-switch-row--disabled' : ''} ${className}`}
      style={style}
    >
      {(hasVisibleLabel || hasSubText) && (
        <div className="uxu-switch-row__text">
          {hasVisibleLabel && (
            <label htmlFor={id} className="uxu-switch-row__label">
              {label}
            </label>
          )}
          {hasSubText && (
            <span className="uxu-switch-row__desc">
              {subText}
            </span>
          )}
        </div>
      )}
      <LiquidSwitch
        checked={value}
        onChange={onChange}
        label=""
        disabled={disabled}
        size={liquidSize}
        name={name}
        aria-label={accessibleLabel}
      />
    </div>
  );
};
