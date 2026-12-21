import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { TooltipProps } from './Tooltip.types';

/**
 * ============================================================================
 * uxiGL PRIMITIVE — TOOLTIP
 * ============================================================================
 * 12-direction translucent tooltip supporting plain, keyboard-shortcut,
 * semantic, glass, and rich structured content.
 */
export const Tooltip: React.FC<TooltipProps> = ({
  id,
  className = '',
  style,
  content,
  title,
  icon,
  badge,
  shortcut,
  footer,
  media,
  placement = 'top',
  variant = 'default',
  size = 'md',
  arrow = true,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  openDelay = 0,
  closeDelay = 0,
  interactive = false,
  maxWidth,
  disabled = false,
  children,
}) => {
  const generatedId = useId();
  const tooltipId = id ? `${id}-tooltip` : `uxu-tooltip-${generatedId}`;
  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isVisible = !disabled && (isControlled ? controlledOpen : internalOpen);
  const isRich = Boolean(title || icon || badge || footer || media);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const handleOpen = useCallback(() => {
    if (disabled) return;
    clearTimers();
    if (openDelay > 0) {
      openTimerRef.current = setTimeout(() => setOpen(true), openDelay);
    } else {
      setOpen(true);
    }
  }, [clearTimers, disabled, openDelay, setOpen]);

  const handleClose = useCallback(() => {
    clearTimers();
    if (closeDelay > 0) {
      closeTimerRef.current = setTimeout(() => setOpen(false), closeDelay);
    } else {
      setOpen(false);
    }
  }, [clearTimers, closeDelay, setOpen]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape' && isVisible) {
        clearTimers();
        setOpen(false);
      }
    },
    [clearTimers, isVisible, setOpen]
  );

  const bubbleStyle: React.CSSProperties | undefined = maxWidth
    ? { maxWidth: typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth }
    : undefined;

  return (
    <span
      id={id}
      className={`uxu-tooltip-wrapper ${className}`.trim()}
      style={style}
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
      onFocus={handleOpen}
      onBlur={handleClose}
      onKeyDown={handleKeyDown}
    >
      <span
        className="uxu-tooltip-trigger"
        aria-describedby={isVisible ? tooltipId : undefined}
      >
        {children}
      </span>

      {isVisible && (
        <span
          id={tooltipId}
          role="tooltip"
          style={bubbleStyle}
          className={[
            'uxu-tooltip',
            `uxu-tooltip--${placement}`,
            `uxu-tooltip--variant-${variant}`,
            `uxu-tooltip--size-${size}`,
            isRich ? 'uxu-tooltip--rich' : '',
            arrow ? 'uxu-tooltip--with-arrow' : '',
            interactive ? 'uxu-tooltip--interactive' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {media && <span className="uxu-tooltip__media">{media}</span>}

          {isRich ? (
            <span className="uxu-tooltip__rich-body">
              {(icon || title || badge || shortcut) && (
                <span className="uxu-tooltip__header">
                  {icon && (
                    <span className="uxu-tooltip__icon" aria-hidden="true">
                      {icon}
                    </span>
                  )}
                  {title && <span className="uxu-tooltip__title">{title}</span>}
                  {badge && <span className="uxu-tooltip__badge">{badge}</span>}
                  {shortcut && <kbd className="uxu-tooltip__kbd">{shortcut}</kbd>}
                </span>
              )}
              <span className="uxu-tooltip__text uxu-tooltip__description">
                {content}
              </span>
              {footer && <span className="uxu-tooltip__footer">{footer}</span>}
            </span>
          ) : (
            <>
              <span className="uxu-tooltip__text">{content}</span>
              {shortcut && <kbd className="uxu-tooltip__kbd">{shortcut}</kbd>}
            </>
          )}

          {arrow && <span className="uxu-tooltip__arrow" aria-hidden="true" />}
        </span>
      )}
    </span>
  );
};
