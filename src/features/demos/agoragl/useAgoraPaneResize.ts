import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';

export const DEFAULT_LEFT_WIDTH = 296;
export const DEFAULT_RIGHT_WIDTH = 288;
export const MIN_PANE_WIDTH = 220;
export const MAX_PANE_WIDTH = 480;

export type ResizeSide = 'left' | 'right';

function clampWidth(value: number): number {
  return Math.min(MAX_PANE_WIDTH, Math.max(MIN_PANE_WIDTH, Math.round(value)));
}

export interface UseAgoraPaneResizeResult {
  leftWidth: number;
  rightWidth: number;
  activeSide: ResizeSide | null;
  startResize: (side: ResizeSide, event: React.PointerEvent<HTMLDivElement>) => void;
  handleKeyDown: (side: ResizeSide, event: React.KeyboardEvent<HTMLDivElement>) => void;
  resetSide: (side: ResizeSide) => void;
}

export function useAgoraPaneResize(): UseAgoraPaneResizeResult {
  const [leftWidth, setLeftWidth] = useState(DEFAULT_LEFT_WIDTH);
  const [rightWidth, setRightWidth] = useState(DEFAULT_RIGHT_WIDTH);
  const [activeSide, setActiveSide] = useState<ResizeSide | null>(null);

  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  const startResize = useCallback(
    (side: ResizeSide, event: React.PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;
      event.preventDefault();
      cleanupRef.current?.();

      const startX = event.clientX;
      const startWidth = side === 'left' ? leftWidth : rightWidth;
      setActiveSide(side);
      const prevCursor = document.body.style.cursor;
      const prevUserSelect = document.body.style.userSelect;
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';

      const onMove = (moveEvent: PointerEvent) => {
        const delta = moveEvent.clientX - startX;
        const nextWidth = clampWidth(
          side === 'left' ? startWidth + delta : startWidth - delta,
        );
        if (side === 'left') {
          setLeftWidth(nextWidth);
        } else {
          setRightWidth(nextWidth);
        }
      };

      const finish = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', finish);
        window.removeEventListener('pointercancel', finish);
        document.body.style.cursor = prevCursor;
        document.body.style.userSelect = prevUserSelect;
        setActiveSide(null);
        cleanupRef.current = null;
      };

      cleanupRef.current = finish;
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', finish);
      window.addEventListener('pointercancel', finish);
    },
    [leftWidth, rightWidth],
  );

  const handleKeyDown = useCallback(
    (side: ResizeSide, event: React.KeyboardEvent<HTMLDivElement>) => {
      const step = event.shiftKey ? 32 : 16;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (side === 'left') setLeftWidth((w) => clampWidth(w - step));
        else setRightWidth((w) => clampWidth(w + step));
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (side === 'left') setLeftWidth((w) => clampWidth(w + step));
        else setRightWidth((w) => clampWidth(w - step));
      } else if (event.key === 'Home') {
        event.preventDefault();
        if (side === 'left') setLeftWidth(DEFAULT_LEFT_WIDTH);
        else setRightWidth(DEFAULT_RIGHT_WIDTH);
      }
    },
    [],
  );

  const resetSide = useCallback((side: ResizeSide) => {
    if (side === 'left') setLeftWidth(DEFAULT_LEFT_WIDTH);
    else setRightWidth(DEFAULT_RIGHT_WIDTH);
  }, []);

  return {
    leftWidth,
    rightWidth,
    activeSide,
    startResize,
    handleKeyDown,
    resetSide,
  };
}
