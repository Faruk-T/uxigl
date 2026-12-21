import React from 'react';
import { Tooltip } from './Tooltip';
import type { RichTooltipProps } from './Tooltip.types';

/**
 * Convenience component for structured rich tooltips with title, description,
 * optional icon/badge/media, shortcut, and footer.
 */
export const RichTooltip: React.FC<RichTooltipProps> = ({
  title,
  description,
  variant = 'glass',
  size = 'lg',
  maxWidth = 280,
  ...rest
}) => (
  <Tooltip
    {...rest}
    title={title}
    content={description}
    variant={variant}
    size={size}
    maxWidth={maxWidth}
  />
);
