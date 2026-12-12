import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'osgl-icon-label-scale';
const EVENT_NAME = 'osgl:icon-label-scale';
const MIN_SCALE = 80;
const MAX_SCALE = 125;

function clampScale(value: number): number {
  if (!Number.isFinite(value)) return 100;
  return Math.max(MIN_SCALE, Math.min(MAX_SCALE, Math.round(value)));
}

function readStoredScale(): number {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? clampScale(Number(saved)) : 100;
  } catch {
    return 100;
  }
}

export function computeIconLabelFontSize(basePx: number, scalePct: number): number {
  return Math.max(9, Math.min(20, Number((basePx * (scalePct / 100)).toFixed(1))));
}

export function useIconLabelScale(): [number, (pct: number) => void] {
  const [scale, setScale] = useState<number>(readStoredScale);

  useEffect(() => {
    const onScale = (e: Event) => {
      const detail = (e as CustomEvent<number>).detail;
      if (typeof detail === 'number' && Number.isFinite(detail)) {
        setScale(clampScale(detail));
      }
    };
    window.addEventListener(EVENT_NAME, onScale);
    return () => window.removeEventListener(EVENT_NAME, onScale);
  }, []);

  const updateScale = useCallback((pct: number) => {
    const next = clampScale(pct);
    setScale(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
      window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: next }));
    } catch {
      // ignore storage errors
    }
  }, []);

  return [scale, updateScale];
}
