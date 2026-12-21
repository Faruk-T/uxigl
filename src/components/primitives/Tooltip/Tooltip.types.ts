import type React from 'react';
import type { IdentifiableProps } from '../../../core/contracts/ComponentContracts';

/**
 * Supported overlay placement directions (shared by Tooltip & Popover).
 */
export type OverlayPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

export type TooltipPlacement = OverlayPlacement;

export type TooltipVariant =
  | 'default'
  | 'glass'
  | 'dark'
  | 'light'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export type TooltipSize = 'sm' | 'md' | 'lg';

export interface TooltipProps extends IdentifiableProps {
  /** Primary tooltip content (text or custom ReactNode). */
  content: React.ReactNode;
  /** Optional rich title displayed above content. */
  title?: React.ReactNode;
  /** Optional leading icon or avatar. */
  icon?: React.ReactNode;
  /** Optional compact badge displayed next to the title. */
  badge?: React.ReactNode;
  /** Optional keyboard shortcut hint (e.g. "Ctrl+K"). */
  shortcut?: string;
  /** Optional footer row (e.g. meta info or quick action). */
  footer?: React.ReactNode;
  /** Optional preview media slot rendered at top of rich tooltip. */
  media?: React.ReactNode;
  /** Placement relative to the trigger element. */
  placement?: TooltipPlacement;
  /** Visual surface variant. */
  variant?: TooltipVariant;
  /** Size density. */
  size?: TooltipSize;
  /** Show directional arrow pointer. */
  arrow?: boolean;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for uncontrolled usage. */
  defaultOpen?: boolean;
  /** Callback fired when visibility changes. */
  onOpenChange?: (open: boolean) => void;
  /** Delay before showing in milliseconds. */
  openDelay?: number;
  /** Delay before hiding in milliseconds. */
  closeDelay?: number;
  /** Allow hovering inside the tooltip without closing it. */
  interactive?: boolean;
  /** Optional maximum width (CSS value or pixel number). */
  maxWidth?: number | string;
  /** Disable tooltip display entirely. */
  disabled?: boolean;
  /** Trigger element(s). */
  children: React.ReactNode;
}

export interface RichTooltipProps
  extends Omit<TooltipProps, 'content'> {
  /** Main body description text or node. */
  description: React.ReactNode;
  /** Optional title (recommended for rich tooltips). */
  title: React.ReactNode;
}
