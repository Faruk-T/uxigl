import React from 'react';
import { RangeSlider } from '../liquid-glass/controls/RangeSlider';
import { GlassCounter } from '../liquid-glass/glass-counter';
import type { SliderProps } from '../primitives/Slider/Slider';

export const GlassSliderBridge: React.FC<SliderProps> = ({
  className = '',
  style,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  helperText,
  disabled = false,
  showValue = true,
  valueSuffix = '',
  leadingIcon,
  trailingIcon,
}) => {
  return (
    <div className={`uxu-slider-group ${className}`} style={style}>
      {(label || showValue) && (
        <div className="uxu-slider-group__header">
          {label && (
            <span className="uxu-slider-group__label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {leadingIcon}
              {label}
            </span>
          )}
          {showValue && (
            <span className="uxu-slider-group__value" style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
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
        />
        {trailingIcon}
      </div>
      {helperText && <div className="uxu-slider-group__helper">{helperText}</div>}
    </div>
  );
};
