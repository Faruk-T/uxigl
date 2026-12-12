import React from 'react';
import { GlassTabs } from '../liquid-glass/glass-tabs';
import type { SegmentedControlProps } from '../composites/SegmentedControl/SegmentedControl';

export function GlassSegmentedControlBridge<T extends string>({
  options,
  value,
  onChange,
  className = '',
  style,
  fullWidth = false,
  label,
}: SegmentedControlProps<T>) {
  return (
    <div
      className={className}
      style={{
        ...(fullWidth ? { width: '100%' } : null),
        ...style,
      }}
    >
      <GlassTabs
        aria-label={typeof label === 'string' ? label : 'Segmented control'}
        value={value}
        onValueChange={(next) => onChange(next as T)}
        options={options.map((opt) => ({
          value: opt.value,
          label: opt.label,
        }))}
      />
    </div>
  );
}
