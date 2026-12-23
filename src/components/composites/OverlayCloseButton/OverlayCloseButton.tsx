import React from 'react';
import { X } from 'lucide-react';
import { GlassButton } from '../../liquid-glass/glass-button';
import { useLiquidGlassActive } from '../../../providers/LiquidGlassContext';

export interface OverlayCloseButtonProps {
  /** Callback fired when the close control is activated. */
  onClick: () => void;
  /** Accessible label announced to assistive technologies. */
  ariaLabel: string;
  /** Native tooltip title (defaults to `'Kapat'`). */
  title?: string;
  /** Optional extra CSS class names merged onto the button. */
  className?: string;
  /** Optional test identifier. */
  'data-testid'?: string;
}

const BASE_CLOSE_CLASSES = 'uxu-modal__close rounded-full bg-rose-600 text-white h-9 w-9 px-0';

/**
 * Shared crimson circular close control for overlay surfaces (`Modal`, `Drawer`,
 * `ThemeStudioDrawer`). Renders a tinted `GlassButton` in Quality Mode
 * (`useLiquidGlassActive() === true`) and a zero-`<canvas>` native `<button>`
 * with identical crimson styling in Performance Mode.
 */
export const OverlayCloseButton: React.FC<OverlayCloseButtonProps> = ({
  onClick,
  ariaLabel,
  title = 'Kapat',
  className = '',
  'data-testid': dataTestId,
}) => {
  const isLiquidGlassActive = useLiquidGlassActive();
  const classes = className ? `${BASE_CLOSE_CLASSES} ${className}` : BASE_CLOSE_CLASSES;

  if (isLiquidGlassActive) {
    return (
      <GlassButton
        type="button"
        size="sm"
        material="tinted"
        className={classes}
        data-uxu-glass-close="true"
        data-testid={dataTestId}
        onClick={onClick}
        aria-label={ariaLabel}
        title={title}
      >
        <X size={16} strokeWidth={2.2} aria-hidden="true" />
      </GlassButton>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      data-uxu-glass-close="false"
      data-testid={dataTestId}
      onClick={onClick}
      aria-label={ariaLabel}
      title={title}
    >
      <X size={16} strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
};
