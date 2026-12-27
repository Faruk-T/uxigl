import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { matchesTrSearch } from '../../primitives/Select/selectHelpers';
import { useHorizontalTabSwipe } from '../../../hooks/useHorizontalTabSwipe';
import type {
  ResponsiveSidebarTabItem,
  ResponsiveSidebarTabsProps,
} from './ResponsiveSidebarTabs.types';

const WIDTH_STORAGE_PREFIX = 'uxigl:rst-width:';

function clampWidth(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(val)));
}

function readStoredSidebarWidth(
  storageKey: string | undefined,
  fallback: number,
  min: number,
  max: number
): number {
  if (!storageKey || typeof window === 'undefined') return clampWidth(fallback, min, max);
  try {
    const raw = window.localStorage.getItem(`${WIDTH_STORAGE_PREFIX}${storageKey}`);
    const parsed = raw ? Number(raw) : NaN;
    if (Number.isFinite(parsed) && parsed > 0) return clampWidth(parsed, min, max);
  } catch {
    // ignore storage access errors
  }
  return clampWidth(fallback, min, max);
}

export function ResponsiveSidebarTabs<T extends string = string>({
  items,
  activeId,
  onChange,
  children,
  sidebarHeader,
  showHeaderOnMobile = false,
  sidebarFooter,
  navTitle,
  searchable = false,
  searchPlaceholder = 'Bölüm ara...',
  defaultWidth = 256,
  minWidth = 196,
  maxWidth = 460,
  storageKey,
  side = 'left',
  collapsed = false,
  fullHeight = false,
  enableContentSwipe = true,
  ariaLabel = 'Bölüm Sekmeleri',
  className = '',
  contentClassName = '',
  'data-testid': dataTestId,
}: ResponsiveSidebarTabsProps<T>): React.JSX.Element {
  const [width, setWidth] = useState<number>(() =>
    readStoredSidebarWidth(storageKey, defaultWidth, minWidth, maxWidth)
  );
  const [dragging, setDragging] = useState(false);
  const [query, setQuery] = useState('');
  const dragRef = useRef<{ startX: number; startWidth: number } | null>(null);
  const tabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!storageKey || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(`${WIDTH_STORAGE_PREFIX}${storageKey}`, String(width));
    } catch {
      // ignore storage errors
    }
  }, [storageKey, width]);

  useEffect(() => {
    const activeBtn = tabButtonRefs.current[activeId];
    activeBtn?.scrollIntoView?.({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [activeId]);

  const handleDividerPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      dragRef.current = { startX: e.clientX, startWidth: width };
      setDragging(true);
    },
    [width]
  );

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      const st = dragRef.current;
      if (!st) return;
      const delta = side === 'left' ? e.clientX - st.startX : st.startX - e.clientX;
      setWidth(clampWidth(st.startWidth + delta, minWidth, maxWidth));
    };
    const onUp = () => {
      dragRef.current = null;
      setDragging(false);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [dragging, maxWidth, minWidth, side]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return items;
    return items.filter((item) => {
      const text = [
        typeof item.label === 'string' ? item.label : '',
        typeof item.shortLabel === 'string' ? item.shortLabel : '',
        item.group ?? '',
        item.keywords ?? '',
        item.id,
      ]
        .filter(Boolean)
        .join(' ');
      return matchesTrSearch(text, trimmed);
    });
  }, [items, query]);

  const groupedEntries = useMemo(() => {
    const groups: Array<{ group: string | null; entries: Array<ResponsiveSidebarTabItem<T>> }> = [];
    for (const item of filteredItems) {
      const g = item.group ?? null;
      const last = groups[groups.length - 1];
      if (last && last.group === g) {
        last.entries.push(item);
      } else {
        groups.push({ group: g, entries: [item] });
      }
    }
    return groups;
  }, [filteredItems]);

  const swipeHandlers = useHorizontalTabSwipe({
    items,
    activeId,
    onChange,
    enabled: enableContentSwipe,
  });

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentId: T) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
      return;
    }
    const enabledItems = filteredItems.filter((it) => !it.disabled);
    if (enabledItems.length === 0) return;
    e.preventDefault();
    const pos = enabledItems.findIndex((it) => it.id === currentId);
    let nextPos = 0;
    if (e.key === 'Home') nextPos = 0;
    else if (e.key === 'End') nextPos = enabledItems.length - 1;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextPos = pos === -1 ? 0 : (pos + 1) % enabledItems.length;
    } else {
      nextPos = pos <= 0 ? enabledItems.length - 1 : pos - 1;
    }
    const nextItem = enabledItems[nextPos];
    if (nextItem) {
      onChange(nextItem.id);
      tabButtonRefs.current[nextItem.id]?.focus();
    }
  };

  const sidebarNode = (
    <aside className="uxu-rst__sidebar">
      {sidebarHeader && (
        <div
          className={`uxu-rst__header ${showHeaderOnMobile ? 'uxu-rst__header--mobile-visible' : ''}`.trim()}
        >
          {sidebarHeader}
        </div>
      )}

      {searchable && (
        <div className="uxu-rst__search">
          <Search size={14} className="uxu-rst__search-icon" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="uxu-rst__search-input"
          />
          {query && (
            <button
              type="button"
              className="uxu-rst__search-clear"
              onClick={() => setQuery('')}
              aria-label="Aramayı temizle"
            >
              <X size={12} />
            </button>
          )}
        </div>
      )}

      {navTitle && <div className="uxu-rst__nav-title">{navTitle}</div>}

      <div
        role="tablist"
        aria-label={ariaLabel}
        data-uxu-single-row-mobile="true"
        className="uxu-rst__rail"
      >
        {groupedEntries.map((grp, gIdx) => (
          <div key={`${grp.group ?? 'default'}-${gIdx}`} className="uxu-rst__group">
            {grp.group && <div className="uxu-rst__group-label">{grp.group}</div>}
            {gIdx > 0 && <span className="uxu-rst__mobile-sep" aria-hidden="true" />}
            {grp.entries.map((item) => {
              const isActive = item.id === activeId;
              const isDisabled = Boolean(item.disabled);
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabButtonRefs.current[item.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-disabled={isDisabled || undefined}
                  tabIndex={isActive ? 0 : -1}
                  disabled={isDisabled}
                  data-testid={item['data-testid']}
                  data-tab-id={item.id}
                  onClick={() => !isDisabled && onChange(item.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, item.id)}
                  className={[
                    'uxu-rst__tab',
                    isActive ? 'uxu-rst__tab--active' : '',
                    item.danger ? 'uxu-rst__tab--danger' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {item.icon && <span className="uxu-rst__tab-icon">{item.icon}</span>}
                  <span className="uxu-rst__tab-label">
                    {item.shortLabel ? (
                      <>
                        <span className="uxu-rst__label-full">{item.label}</span>
                        <span className="uxu-rst__label-short">{item.shortLabel}</span>
                      </>
                    ) : (
                      item.label
                    )}
                  </span>
                  {item.badge !== undefined && item.badge !== null && (
                    <span className="uxu-rst__tab-badge">{item.badge}</span>
                  )}
                  {item.warningDot && (
                    <span className="uxu-rst__tab-dot" aria-label="Dikkat gerektiren bildirim" />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {sidebarFooter && <div className="uxu-rst__footer">{sidebarFooter}</div>}
    </aside>
  );

  const dividerNode = (
    <div
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label="Yan panel genişliğini ayarla"
      aria-valuemin={minWidth}
      aria-valuemax={maxWidth}
      aria-valuenow={width}
      className="uxu-rst__divider"
      onPointerDown={handleDividerPointerDown}
      onDoubleClick={() => setWidth(clampWidth(defaultWidth, minWidth, maxWidth))}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 40 : 16;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setWidth((w) => clampWidth(side === 'left' ? w - step : w + step, minWidth, maxWidth));
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setWidth((w) => clampWidth(side === 'left' ? w + step : w - step, minWidth, maxWidth));
        } else if (e.key === 'Home') {
          e.preventDefault();
          setWidth(clampWidth(defaultWidth, minWidth, maxWidth));
        }
      }}
    />
  );

  const mainNode = (
    <div
      role="tabpanel"
      className={`uxu-rst__content ${contentClassName}`.trim()}
      onTouchStart={swipeHandlers.onTouchStart}
      onTouchEnd={swipeHandlers.onTouchEnd}
    >
      {children}
    </div>
  );

  return (
    <div
      data-testid={dataTestId}
      style={{ '--uxu-rst-width': `${width}px` } as React.CSSProperties}
      className={[
        'uxu-rst',
        side === 'right' ? 'uxu-rst--right' : '',
        collapsed ? 'uxu-rst--collapsed' : '',
        fullHeight ? 'uxu-rst--full-height' : '',
        dragging ? 'uxu-rst--dragging' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {collapsed ? (
        mainNode
      ) : side === 'left' ? (
        <>
          {sidebarNode}
          {dividerNode}
          {mainNode}
        </>
      ) : (
        <>
          {mainNode}
          {dividerNode}
          {sidebarNode}
        </>
      )}
    </div>
  );
}
