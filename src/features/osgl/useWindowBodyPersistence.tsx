import React, { useCallback, useEffect, useRef } from 'react';

const WIN_SCROLL_KEY = 'uxu.osgl.winscroll.v1';
const WIN_TAB_KEY = 'uxu.osgl.wintab.v1';

function readMap<T>(key: string): Record<string, T> {
  if (typeof window === 'undefined' || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, T>) : {};
  } catch {
    return {};
  }
}

function writeMapEntry<T>(key: string, appId: string, value: T): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const next = readMap<T>(key);
    next[appId] = value;
    window.localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

export function PersistedWindowBody({
  appId,
  className,
  style,
  children,
}: {
  appId: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const scrollingStateTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;

    const savedTabs = readMap<number>(WIN_TAB_KEY);
    const savedTabIdx = savedTabs[appId];
    if (typeof savedTabIdx === 'number' && savedTabIdx >= 0) {
      const tabs = el.querySelectorAll<HTMLElement>('[role="tab"]');
      const targetTab = tabs[savedTabIdx];
      if (targetTab && targetTab.getAttribute('aria-selected') !== 'true') {
        targetTab.click();
      }
    }

    const savedScrolls = readMap<number>(WIN_SCROLL_KEY);
    const targetScroll = savedScrolls[appId];
    if (typeof targetScroll === 'number' && targetScroll > 0) {
      const applyScroll = () => {
        if (bodyRef.current) {
          bodyRef.current.scrollTop = targetScroll;
        }
      };
      applyScroll();
      const raf = window.requestAnimationFrame(applyScroll);
      const timer = window.setTimeout(applyScroll, 140);
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }
    return undefined;
  }, [appId]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      if (scrollingStateTimerRef.current !== null) {
        window.clearTimeout(scrollingStateTimerRef.current);
      }
    };
  }, []);

  const handleScroll = useCallback(() => {
    const el = bodyRef.current;
    if (!el) return;
    el.setAttribute('data-scrolling', 'true');
    if (scrollingStateTimerRef.current !== null) {
      window.clearTimeout(scrollingStateTimerRef.current);
    }
    scrollingStateTimerRef.current = window.setTimeout(() => {
      bodyRef.current?.removeAttribute('data-scrolling');
    }, 850);

    const top = el.scrollTop;
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      writeMapEntry(WIN_SCROLL_KEY, appId, top);
    }, 90);
  }, [appId]);

  const handleClickCapture = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = bodyRef.current;
      if (!el) return;
      const tabEl = (e.target as HTMLElement | null)?.closest('[role="tab"]') as HTMLElement | null;
      if (!tabEl || !el.contains(tabEl)) return;
      const tabs = Array.from(el.querySelectorAll<HTMLElement>('[role="tab"]'));
      const idx = tabs.indexOf(tabEl);
      if (idx >= 0) {
        writeMapEntry(WIN_TAB_KEY, appId, idx);
      }
    },
    [appId]
  );

  return (
    <div
      ref={bodyRef}
      className={className}
      style={style}
      onScroll={handleScroll}
      onClickCapture={handleClickCapture}
    >
      {children}
    </div>
  );
}
