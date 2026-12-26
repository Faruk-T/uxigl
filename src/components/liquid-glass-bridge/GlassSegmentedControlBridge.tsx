import React from 'react';
import { GlassTabs } from '../liquid-glass/glass-tabs';
import type { SegmentedControlProps } from '../composites/SegmentedControl/SegmentedControl';

export function GlassSegmentedControlBridge<T extends string>({
  id,
  options,
  value,
  onChange,
  className = '',
  style,
  size = 'md',
  fullWidth = false,
  label,
  'aria-label': ariaLabel,
  name,
  'data-testid': dataTestId,
}: SegmentedControlProps<T>) {
  const glassSize: 'sm' | 'md' | 'lg' =
    size === 'xs' || size === 'sm' ? 'sm' : size === 'lg' || size === 'xl' ? 'lg' : 'md';

  const accessibleLabel =
    ariaLabel ??
    (typeof label === 'string' && label.trim().length > 0 ? label.trim() : 'Segmented control');

  return (
    <div
      id={id}
      data-testid={dataTestId}
      className={`uxu-segmented-wrapper uxu-segmented-glass ${
        fullWidth ? 'uxu-segmented-wrapper--full uxu-segmented-glass--full' : ''
      } ${className}`.trim()}
      style={{
        maxWidth: '100%',
        overflowX: 'auto',
        overflowY: 'hidden',
        scrollbarWidth: 'none',
        padding: 2,
        ...(fullWidth ? { width: '100%' } : null),
        ...style,
      }}
    >
      {label && <div className="uxu-field__label">{label}</div>}
      <GlassTabs
        aria-label={accessibleLabel}
        value={value}
        onValueChange={(next) => onChange(next as T)}
        size={glassSize}
        name={name}
        className={`uxu-segmented-glass__tabs ${fullWidth ? 'uxu-segmented-glass__tabs--full' : ''}`.trim()}
        highlightClassName="uxu-segmented-glass__highlight"
        options={options.map((opt) => ({
          value: opt.value,
          label: opt.label,
          icon: opt.icon,
        }))}
      />
    </div>
  );
}
