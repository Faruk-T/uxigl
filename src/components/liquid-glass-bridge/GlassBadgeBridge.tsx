import React from 'react';
import { GlassBadge } from '../liquid-glass/glass-badge';
import type { BadgeProps } from '../primitives/Badge/Badge';

export const GlassBadgeBridge: React.FC<BadgeProps> = ({
  className = '',
  style,
  children,
}) => {
  return (
    <GlassBadge className={className}>
      {typeof children === 'string' ? children : String(children ?? '')}
    </GlassBadge>
  );
};
