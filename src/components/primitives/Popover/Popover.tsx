import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  PopoverBody,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
} from './PopoverParts';
import type { PopoverProps } from './Popover.types';

/**
 * ============================================================================
 * uxiGL PRIMITIVE — POPOVER
 * ============================================================================
 * Interactive 12-direction popover supporting click/hover/focus/manual triggers,
 * rich structured header/body/footer slots, glass/dark/elevated variants,
 * arrow pointers, outside-click dismissal, and Escape keyboard handling.
 */
export const Popover: React.FC<PopoverProps> = ({
  id,
  className = '',
  style,
  trigger,
  content,
  title,
  subtitle,
  icon,
  footer,
  showCloseButton = false,
  closeButtonLabel = 'Kapat',
  placement = 'bottom',
  triggerMode = 'click',
  variant = 'glass',
  size = 'md',
  arrow = true,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  closeOnOutsideClick = true,
  closeOnEscape = true,
  closeDelay = 120,
  disabled = false,
  role = 'dialog',
  ariaLabel,
  width,
}) => {
  const generatedId = useId();
  const popoverId = id ? `${id}-popover` : `uxu-popover-${generatedId}`;
  const titleId = `${popoverId}-title`;
  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isOpen = !disabled && (isControlled ? controlledOpen : internalOpen);
  const hasHeader = Boolean(title || subtitle || icon || showCloseButton);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  const setOpen = useCallback(
    (next: boolean) => {
      if (disabled && next) return;
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [disabled, isControlled, onOpenChange]
  );

  useEffect(() => {
    if (!isOpen || !closeOnOutsideClick) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [closeOnOutsideClick, isOpen, setOpen]);

  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [closeOnEscape, isOpen, setOpen]);

  const handleMouseEnter = () => {
    if (triggerMode !== 'hover') return;
    clearCloseTimer();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    if (triggerMode !== 'hover') return;
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setOpen(false), closeDelay);
  };

  const handleTriggerClick = () => {
    if (triggerMode !== 'click') return;
    setOpen(!isOpen);
  };

  const handleFocus = () => {
    if (triggerMode === 'focus') setOpen(true);
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (
      triggerMode === 'focus' &&
      !wrapperRef.current?.contains(event.relatedTarget as Node)
    ) {
      setOpen(false);
    }
  };

  const panelStyle: React.CSSProperties | undefined = width
    ? { width: typeof width === 'number' ? `${width}px` : width }
    : undefined;

  return (
    <div
      ref={wrapperRef}
      id={id}
      className={`uxu-popover-wrapper ${className}`.trim()}
      style={style}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onBlur={handleBlur}
    >
      <div
        className="uxu-popover-trigger"
        onClick={handleTriggerClick}
        onFocus={handleFocus}
        aria-expanded={isOpen}
        aria-haspopup={role === 'region' ? undefined : role}
        aria-controls={isOpen ? popoverId : undefined}
      >
        {trigger}
      </div>

      {isOpen && (
        <div
          id={popoverId}
          role={role}
          aria-labelledby={title ? titleId : undefined}
          aria-label={!title ? ariaLabel : undefined}
          style={panelStyle}
          className={[
            'uxu-popover',
            `uxu-popover--${placement}`,
            `uxu-popover--variant-${variant}`,
            `uxu-popover--size-${size}`,
            arrow ? 'uxu-popover--with-arrow' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {hasHeader && (
            <PopoverHeader>
              <div className="uxu-popover__header-main">
                {icon && (
                  <span className="uxu-popover__icon" aria-hidden="true">
                    {icon}
                  </span>
                )}
                <div className="uxu-popover__titles">
                  {title && (
                    <PopoverTitle>
                      <span id={titleId}>{title}</span>
                    </PopoverTitle>
                  )}
                  {subtitle && <PopoverDescription>{subtitle}</PopoverDescription>}
                </div>
              </div>
              {showCloseButton && (
                <button
                  type="button"
                  className="uxu-popover__close"
                  aria-label={closeButtonLabel}
                  onClick={() => setOpen(false)}
                >
                  ×
                </button>
              )}
            </PopoverHeader>
          )}

          <PopoverBody>{content}</PopoverBody>
          {footer && <PopoverFooter>{footer}</PopoverFooter>}
          {arrow && <span className="uxu-popover__arrow" aria-hidden="true" />}
        </div>
      )}
    </div>
  );
};
