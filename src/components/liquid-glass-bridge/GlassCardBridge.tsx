import React from 'react';
import { GlassCard } from '../liquid-glass/glass-card';
import type { CardProps } from '../composites/Card/Card';

export const GlassCardBridge: React.FC<CardProps> = ({
  id,
  className = '',
  style,
  variant = 'glass',
  material,
  interactive = false,
  padding = 'md',
  title,
  subtitle,
  eyebrow,
  headerIcon,
  headerAction,
  footer,
  glowOnHover = false,
  onClick,
  children,
}) => {
  const classes = [
    'uxu-card',
    `uxu-card--${variant}`,
    material ? `uxu-material--${material}` : '',
    `uxu-card--pad-${padding}`,
    interactive || Boolean(onClick) ? 'uxu-card--interactive' : '',
    glowOnHover ? 'uxu-card--glow' : '',
    'rounded-[inherit]',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const hasHeader = Boolean(
    title || subtitle || eyebrow || headerIcon || headerAction
  );

  return (
    <GlassCard
      id={id}
      style={{
        minWidth: 0,
        maxWidth: '100%',
        borderRadius: 'var(--uxu-radius-lg)',
        ...style,
      }}
      className={classes}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {hasHeader && (
        <div className="uxu-card__header">
          <div className="uxu-card__header-main">
            {headerIcon && (
              <div className="uxu-card__header-icon">{headerIcon}</div>
            )}
            <div className="uxu-card__titles">
              {eyebrow && <div className="uxu-card__eyebrow">{eyebrow}</div>}
              {title && <h3 className="uxu-card__title">{title}</h3>}
              {subtitle && <p className="uxu-card__subtitle">{subtitle}</p>}
            </div>
          </div>
          {headerAction && (
            <div className="uxu-card__header-action">{headerAction}</div>
          )}
        </div>
      )}

      <div className="uxu-card__body">{children}</div>

      {footer && <div className="uxu-card__footer">{footer}</div>}
    </GlassCard>
  );
};
