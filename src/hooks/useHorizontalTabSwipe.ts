import React, { useCallback, useRef } from 'react';

export interface UseHorizontalTabSwipeOptions<T extends string> {
  items: ReadonlyArray<{ id: T; disabled?: boolean }>;
  activeId: T;
  onChange: (nextId: T) => void;
  enabled?: boolean;
  thresholdPx?: number;
}

const INTERACTIVE_SWIPE_IGNORE_SELECTOR = [
  '[data-sheetgl-root]',
  '[data-no-tab-swipe="true"]',
  '.uxu-tabs',
  '.uxu-rst__rail',
  'input',
  'textarea',
  'select',
  '[contenteditable="true"]',
  '[role="slider"]',
].join(', ');

function hasHorizontalScrollableAncestor(
  target: EventTarget | null,
  boundary: HTMLElement | null
): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.closest(INTERACTIVE_SWIPE_IGNORE_SELECTOR)) return true;

  let el: HTMLElement | null = target;
  while (el && el !== boundary && el !== document.body) {
    if (el.scrollWidth > el.clientWidth + 6 && typeof window !== 'undefined') {
      const style = window.getComputedStyle(el);
      if (style.overflowX === 'auto' || style.overflowX === 'scroll') {
        return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Provides conflict-safe touch horizontal swipe navigation across tab panes.
 * Swiping left advances to the next enabled tab; swiping right returns to the previous enabled tab.
 */
export function useHorizontalTabSwipe<T extends string>({
  items,
  activeId,
  onChange,
  enabled = true,
  thresholdPx = 56,
}: UseHorizontalTabSwipeOptions<T>) {
  const startRef = useRef<{ x: number; y: number; ignored: boolean } | null>(null);

  const onTouchStart = useCallback(
    (e: React.TouchEvent<HTMLElement>) => {
      if (!enabled || e.touches.length !== 1) {
        startRef.current = null;
        return;
      }
      const t = e.touches[0];
      const ignored = hasHorizontalScrollableAncestor(e.target, e.currentTarget);
      startRef.current = { x: t.clientX, y: t.clientY, ignored };
    },
    [enabled]
  );

  const onTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLElement>) => {
      const start = startRef.current;
      startRef.current = null;
      if (!enabled || !start || start.ignored || e.changedTouches.length === 0) return;

      const t = e.changedTouches[0];
      const deltaX = t.clientX - start.x;
      const deltaY = t.clientY - start.y;

      if (Math.abs(deltaX) < thresholdPx || Math.abs(deltaX) < Math.abs(deltaY) * 1.8) {
        return;
      }

      const enabledItems = items.filter((item) => !item.disabled);
      if (enabledItems.length <= 1) return;

      const currentIdx = enabledItems.findIndex((item) => item.id === activeId);
      if (currentIdx === -1) return;

      if (deltaX < 0 && currentIdx < enabledItems.length - 1) {
        onChange(enabledItems[currentIdx + 1].id);
      } else if (deltaX > 0 && currentIdx > 0) {
        onChange(enabledItems[currentIdx - 1].id);
      }
    },
    [activeId, enabled, items, onChange, thresholdPx]
  );

  return { onTouchStart, onTouchEnd };
}
