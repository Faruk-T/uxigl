import type React from 'react';
import type { IdentifiableProps } from '../../../core/contracts/ComponentContracts';
import type { OverlayPlacement } from '../Tooltip/Tooltip.types';

export type PopoverPlacement = OverlayPlacement;

export type PopoverTrigger = 'click' | 'hover' | 'focus' | 'manual';

export type PopoverVariant =
  | 'default'
  | 'glass'
  | 'elevated'
  | 'bordered'
  | 'dark';

export type PopoverSize = 'sm' | 'md' | 'lg' | 'auto';

export interface PopoverProps extends IdentifiableProps {
  /** Trigger element that opens/closes the popover. */
  trigger: React.ReactNode;
  /** Main body content rendered inside the popover surface. */
  content: React.ReactNode;
  /** Optional structured header title. */
  title?: React.ReactNode;
  /** Optional subtitle displayed below the title. */
  subtitle?: React.ReactNode;
  /** Optional leading icon rendered in the structured header. */
  icon?: React.ReactNode;
  /** Optional footer slot (e.g. confirm/cancel actions). */
  footer?: React.ReactNode;
  /** Show a close button in the structured header. */
  showCloseButton?: boolean;
  /** Accessible label for the close button. */
  closeButtonLabel?: string;
  /** Placement relative to the trigger element (all 12 directions). */
  placement?: PopoverPlacement;
  /** Interaction mode that toggles the popover. */
  triggerMode?: PopoverTrigger;
  /** Visual surface variant. */
  variant?: PopoverVariant;
  /** Width preset. */
  size?: PopoverSize;
  /** Show directional arrow pointer. */
  arrow?: boolean;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for uncontrolled usage. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Close popover when clicking outside. */
  closeOnOutsideClick?: boolean;
  /** Close popover when pressing Escape. */
  closeOnEscape?: boolean;
  /** Hover close delay in milliseconds (only used with triggerMode="hover"). */
  closeDelay?: number;
  /** Disable popover interactions. */
  disabled?: boolean;
  /** ARIA role for the popover surface. */
  role?: 'dialog' | 'menu' | 'listbox' | 'region';
  /** Optional ARIA label when no title is provided. */
  ariaLabel?: string;
  /** Optional explicit width/maxWidth override. */
  width?: number | string;
}
