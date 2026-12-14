import React from 'react';
import { GlassBadge } from '../liquid-glass/glass-badge';
import type { BadgeProps } from '../primitives/Badge/Badge';

function extractPlainText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractPlainText).join('');
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractPlainText(node.props.children);
  }
  return '';
}

export const GlassBadgeBridge: React.FC<BadgeProps> = ({
  id,
  className = '',
  style,
  variant = 'tonal',
  tone = 'primary',
  size = 'md',
  pill = true,
  marquee = false,
  pulse = false,
  leadingIcon,
  trailingIcon,
  children,
  'data-testid': dataTestId,
}) => {
  if (marquee) {
    return (
      <GlassBadge className={className}>
        {extractPlainText(children)}
      </GlassBadge>
    );
  }

  const classes = [
    'uxu-badge',
    `uxu-badge--${variant}`,
    `uxu-badge--${tone}`,
    `uxu-badge--${size}`,
    pill ? 'uxu-badge--pill' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      id={id}
      data-testid={dataTestId}
      className={classes}
      style={{ whiteSpace: 'nowrap', flexShrink: 0, ...style }}
    >
      {pulse && <span className="uxu-badge__pulse-dot" aria-hidden="true" />}
      {leadingIcon && <span className="uxu-badge__icon">{leadingIcon}</span>}
      <span className="uxu-badge__label">{children}</span>
      {trailingIcon && <span className="uxu-badge__icon">{trailingIcon}</span>}
    </span>
  );
};
