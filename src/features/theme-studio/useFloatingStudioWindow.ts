import React, { useEffect, useRef, useState } from 'react';

export function useFloatingStudioWindow(open: boolean, onClose: () => void) {
  const computeClampedSize = (vw: number, vh: number, targetW = 780, targetH = 600) => ({
    width: Math.max(Math.min(300, vw - 16), Math.min(targetW, vw - 24)),
    height: Math.max(Math.min(340, vh - 24), Math.min(targetH, vh - 48)),
  });

  const [size, setSize] = useState<{ width: number; height: number }>(() =>
    computeClampedSize(
      typeof window !== 'undefined' ? window.innerWidth : 1280,
      typeof window !== 'undefined' ? window.innerHeight : 820
    )
  );

  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!open || typeof window === 'undefined') return;
    if (position === null) {
      const clamped = computeClampedSize(window.innerWidth, window.innerHeight, size.width, size.height);
      setSize(clamped);
      setPosition({
        x: Math.max(8, Math.round((window.innerWidth - clamped.width) / 2)),
        y: Math.max(12, Math.round((window.innerHeight - clamped.height) / 2)),
      });
    }
  }, [open, position, size.width, size.height]);

  useEffect(() => {
    if (!open || typeof window === 'undefined') return;
    const onViewportResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setSize((prev) => computeClampedSize(vw, vh, prev.width, prev.height));
      setPosition((prev) => {
        if (!prev) return prev;
        const maxX = Math.max(8, vw - Math.min(prev.x + 280, vw) - 8);
        const maxY = Math.max(8, vh - 64);
        return {
          x: Math.max(8, Math.min(maxX, prev.x)),
          y: Math.max(8, Math.min(maxY, prev.y)),
        };
      });
    };
    window.addEventListener('resize', onViewportResize);
    return () => window.removeEventListener('resize', onViewportResize);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ startX: 0, startY: 0, posX: 0, posY: 0 });
  const dragRafRef = useRef<number | null>(null);

  const handleHeaderPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, input, select, a')) return;
    if (typeof window !== 'undefined' && window.innerWidth <= 680) return;
    e.preventDefault();
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events
    }
    isDraggingRef.current = true;
    const curPos = position || {
      x: Math.max(12, window.innerWidth - size.width - 24),
      y: 48,
    };
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      posX: curPos.x,
      posY: curPos.y,
    };
  };

  const handleHeaderPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartRef.current.startX;
    const deltaY = e.clientY - dragStartRef.current.startY;
    const maxX = Math.max(8, window.innerWidth - size.width - 8);
    const maxY = Math.max(8, window.innerHeight - 64);
    const nextPos = {
      x: Math.max(8, Math.min(maxX, dragStartRef.current.posX + deltaX)),
      y: Math.max(8, Math.min(maxY, dragStartRef.current.posY + deltaY)),
    };
    if (dragRafRef.current === null) {
      dragRafRef.current = requestAnimationFrame(() => {
        setPosition(nextPos);
        dragRafRef.current = null;
      });
    }
  };

  const handleHeaderPointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (dragRafRef.current !== null) {
      cancelAnimationFrame(dragRafRef.current);
      dragRafRef.current = null;
    }
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const isResizingRef = useRef(false);
  const resizeStartRef = useRef({ startX: 0, startY: 0, startW: 0, startH: 0 });
  const resizeRafRef = useRef<number | null>(null);

  const handleResizePointerDown = (e: React.PointerEvent) => {
    if (typeof window !== 'undefined' && window.innerWidth <= 680) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events
    }
    isResizingRef.current = true;
    resizeStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startW: size.width,
      startH: size.height,
    };
  };

  const handleResizePointerMove = (e: React.PointerEvent) => {
    if (!isResizingRef.current) return;
    const deltaX = e.clientX - resizeStartRef.current.startX;
    const deltaY = e.clientY - resizeStartRef.current.startY;
    const curX = position?.x ?? 24;
    const curY = position?.y ?? 48;
    const minW = Math.min(480, window.innerWidth - 24);
    const minH = Math.min(380, window.innerHeight - 32);
    const maxW = Math.max(minW, window.innerWidth - curX - 12);
    const maxH = Math.max(minH, window.innerHeight - curY - 12);
    const nextSize = {
      width: Math.max(minW, Math.min(maxW, resizeStartRef.current.startW + deltaX)),
      height: Math.max(minH, Math.min(maxH, resizeStartRef.current.startH + deltaY)),
    };
    if (resizeRafRef.current === null) {
      resizeRafRef.current = requestAnimationFrame(() => {
        setSize(nextSize);
        resizeRafRef.current = null;
      });
    }
  };

  const handleResizePointerUp = (e: React.PointerEvent) => {
    if (!isResizingRef.current) return;
    isResizingRef.current = false;
    if (resizeRafRef.current !== null) {
      cancelAnimationFrame(resizeRafRef.current);
      resizeRafRef.current = null;
    }
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleResetPosition = () => {
    const next = computeClampedSize(window.innerWidth, window.innerHeight, 780, 600);
    setSize(next);
    setPosition({
      x: Math.max(8, Math.round((window.innerWidth - next.width) / 2)),
      y: Math.max(12, Math.round((window.innerHeight - next.height) / 2)),
    });
  };

  return {
    size,
    position,
    handleHeaderPointerDown,
    handleHeaderPointerMove,
    handleHeaderPointerUp,
    handleResizePointerDown,
    handleResizePointerMove,
    handleResizePointerUp,
    handleResetPosition,
  };
}
