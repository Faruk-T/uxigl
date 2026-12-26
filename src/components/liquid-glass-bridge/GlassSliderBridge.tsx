import React from 'react';
import { RangeSlider } from '../liquid-glass/controls/RangeSlider';
import { GlassCounter } from '../liquid-glass/glass-counter';
import type { SliderProps } from '../primitives/Slider/Slider';

export const GlassSliderBridge: React.FC<SliderProps> = React.memo(({
  id,
  className = '',
  style,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  'aria-label': ariaLabel,
  helperText,
  disabled = false,
  size = 'md',
  showValue = true,
  valueSuffix = '',
  leadingIcon,
  trailingIcon,
  name,
  'data-testid': dataTestId,
}) => {
  const hasVisibleLabel =
    typeof label === 'string' ? label.trim().length > 0 : Boolean(label);
  const accessibleLabel =
    ariaLabel ??
    (typeof label === 'string' && label.trim().length > 0 ? label.trim() : undefined);
  const liquidSize: 'sm' | 'md' | 'lg' | 'xl' =
    size === 'xs' ? 'sm' : size;

  return (
    <div id={id} data-testid={dataTestId} className={`uxu-slider-group ${className}`} style={style}>
      {(hasVisibleLabel || showValue) && (
        <div className="uxu-slider-group__header">
          {hasVisibleLabel && (
            <span className="uxu-slider-group__label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {leadingIcon}
              {label}
            </span>
          )}
          {showValue && (
            <span className="uxu-slider-group__value" style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontVariantNumeric: 'tabular-nums' }}>
              <GlassCounter value={value} />
              {valueSuffix}
            </span>
          )}
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: disabled ? 0.5 : 1, pointerEvents: disabled ? 'none' : undefined }}>
        <RangeSlider
          value={value}
          onChange={onChange}
          min={min}
          max={max}
          step={step}
          size={liquidSize}
          name={name}
          showValue={false}
          aria-label={accessibleLabel}
        />
        {trailingIcon}
      </div>
      {helperText && <div className="uxu-slider-group__helper">{helperText}</div>}
    </div>
  );
});
