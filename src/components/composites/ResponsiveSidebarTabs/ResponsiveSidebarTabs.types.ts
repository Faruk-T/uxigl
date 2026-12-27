import type React from 'react';

export interface ResponsiveSidebarTabItem<T extends string = string> {
  /** Unique tab/section identifier (also used for URL/history routing). */
  id: T;
  /** Primary human-readable label. */
  label: React.ReactNode;
  /** Optional compact label shown on narrow mobile tab strip. */
  shortLabel?: React.ReactNode;
  /** Optional leading icon (standardized at 14px). */
  icon?: React.ReactNode;
  /** Optional plain-text search keywords when `label` is a ReactNode. */
  keywords?: string;
  /** Optional desktop section group heading (rendered as a compact inline separator on mobile). */
  group?: string;
  /** Optional count or status pill rendered on the trailing edge. */
  badge?: React.ReactNode;
  /** Renders a subtle attention/warning indicator dot. */
  warningDot?: boolean;
  /** Disables selection for this item. */
  disabled?: boolean;
  /** Applies destructive/danger semantic styling (e.g. Delete/Danger Zone tab). */
  danger?: boolean;
  /** Optional test identifier applied to the tab button. */
  'data-testid'?: string;
}

export interface ResponsiveSidebarTabsProps<T extends string = string> {
  /** Ordered list of sidebar/tab items. */
  items: ReadonlyArray<ResponsiveSidebarTabItem<T>>;
  /** Currently active tab identifier. */
  activeId: T;
  /** Callback fired on click, keyboard navigation, or touch swipe. */
  onChange: (nextId: T) => void;
  /** Active tab content rendered in the main pane. */
  children: React.ReactNode;
  /** Optional header node rendered above the vertical tab list on desktop (hidden or compacted on mobile). */
  sidebarHeader?: React.ReactNode;
  /** Whether `sidebarHeader` should remain visible above the horizontal mobile tab strip (defaults to `false`). */
  showHeaderOnMobile?: boolean;
  /** Optional footer node rendered at the bottom of the desktop vertical sidebar. */
  sidebarFooter?: React.ReactNode;
  /** Optional section title rendered above the desktop vertical nav list. */
  navTitle?: React.ReactNode;
  /** Enables instant Turkish-aware search filtering in the desktop sidebar. */
  searchable?: boolean;
  /** Search input placeholder when `searchable` is enabled. */
  searchPlaceholder?: string;
  /** Initial desktop sidebar width in pixels (defaults to `256`). */
  defaultWidth?: number;
  /** Minimum resizable desktop sidebar width in pixels (defaults to `196`). */
  minWidth?: number;
  /** Maximum resizable desktop sidebar width in pixels (defaults to `460`). */
  maxWidth?: number;
  /** Optional key used to persist desktop sidebar width in `localStorage`. */
  storageKey?: string;
  /** Desktop sidebar placement (defaults to `'left'`). */
  side?: 'left' | 'right';
  /** Collapses the sidebar completely on desktop when true. */
  collapsed?: boolean;
  /** Stretches both sidebar and main pane to 100% height of the parent container. */
  fullHeight?: boolean;
  /** Enables left/right touch swipe across the main content pane to switch tabs (defaults to `true`). */
  enableContentSwipe?: boolean;
  /** Accessible label for the tablist navigation region. */
  ariaLabel?: string;
  /** Optional root container className. */
  className?: string;
  /** Optional main content pane className. */
  contentClassName?: string;
  /** Optional root `data-testid`. */
  'data-testid'?: string;
}
