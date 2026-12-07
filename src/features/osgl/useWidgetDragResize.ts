import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import type { OSDesktopWidgetDefinition, WidgetPosition, WidgetSize } from './types';
import { areMagneticGuidesEqual } from './useFloatingWindowPointer';
import {
  clampWidgetPosition,
  clampWidgetSize,
  computeWidgetMagneticSnap,
  computeWidgetResizeMagneticSnap,
  snapWidgetToGrid,
  type MagneticGuideLine,
  type WidgetNeighborRect,
} from './widgetLayout';

/**
 * Etkileşim katmanı: masaüstü widget'ları için 60 FPS requestAnimationFrame
 * ve 16px komşu grid manyetizmalı sürükleme (drag) ve boyutlandırma (resize) kancası.
 */
export function useWidgetDragResize({
  viewportSize,
  getNeighbors,
  onMoveWidget,
  onResizeWidget,
}: {
  viewportSize: { w: number; h: number };
  getNeighbors?: (excludeId: string) => WidgetNeighborRect[];
  onMoveWidget: (id: string, pos: WidgetPosition) => void;
  onResizeWidget: (id: string, size: WidgetSize) => void;
}) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragPreviewPos, setDragPreviewPos] = useState<WidgetPosition | null>(null);
  const [magneticGuides, setMagneticGuides] = useState<MagneticGuideLine[]>([]);
  const guidesRef = useRef<MagneticGuideLine[]>([]);

  const updateGuides = (next: MagneticGuideLine[]) => {
    if (areMagneticGuidesEqual(guidesRef.current, next)) return;
    guidesRef.current = next;
    setMagneticGuides(next);
  };

  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    width: number;
    height: number;
    curPos: WidgetPosition;
    snapped: boolean;
    rafId: number | null;
  } | null>(null);

  const [resizingId, setResizingId] = useState<string | null>(null);
  const [resizePreviewSize, setResizePreviewSize] = useState<WidgetSize | null>(null);
  const resizeRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origW: number;
    origH: number;
    posX: number;
    posY: number;
    curSize: WidgetSize;
    snapped: boolean;
    rafId: number | null;
  } | null>(null);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    def: OSDesktopWidgetDefinition,
    curPos: WidgetPosition,
    curSize: WidgetSize
  ) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('button, input, textarea, select, a, [data-widget-resize]')
    ) {
      return;
    }
    e.stopPropagation();
    dragRef.current = {
      id: def.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: curPos.x,
      origY: curPos.y,
      width: curSize.width,
      height: curSize.height,
      curPos,
      snapped: false,
      rafId: null,
    };
    setDraggingId(def.id);
    setDragPreviewPos(curPos);
    updateGuides([]);
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointer id
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const rawX = d.origX + (e.clientX - d.startX);
    const rawY = d.origY + (e.clientY - d.startY);
    const neighbors = getNeighbors ? getNeighbors(d.id) : [];
    const mag = computeWidgetMagneticSnap({
      rawX,
      rawY,
      width: d.width,
      height: d.height,
      neighbors,
      viewportW: viewportSize.w,
      viewportH: viewportSize.h,
    });
    const nextPos = { x: mag.x, y: mag.y };
    d.snapped = mag.snappedX || mag.snappedY;
    updateGuides(mag.guides);

    if (d.curPos.x === nextPos.x && d.curPos.y === nextPos.y) return;
    d.curPos = nextPos;

    if (d.rafId === null) {
      d.rafId = requestAnimationFrame(() => {
        if (dragRef.current) {
          setDragPreviewPos(dragRef.current.curPos);
          dragRef.current.rafId = null;
        }
      });
    }
  };

  const handlePointerUp = () => {
    const d = dragRef.current;
    if (!d) return;
    if (d.rafId !== null) cancelAnimationFrame(d.rafId);
    const targetX = d.snapped ? d.curPos.x : snapWidgetToGrid(d.curPos.x);
    const targetY = d.snapped ? d.curPos.y : snapWidgetToGrid(d.curPos.y);
    const finalPos = clampWidgetPosition(
      targetX,
      targetY,
      d.width,
      d.height,
      viewportSize.w,
      viewportSize.h
    );
    dragRef.current = null;
    setDraggingId(null);
    setDragPreviewPos(null);
    updateGuides([]);
    onMoveWidget(d.id, finalPos);
  };

  const handleResizeDown = (
    e: React.PointerEvent<HTMLDivElement>,
    id: string,
    pos: WidgetPosition,
    size: WidgetSize
  ) => {
    e.stopPropagation();
    resizeRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origW: size.width,
      origH: size.height,
      posX: pos.x,
      posY: pos.y,
      curSize: size,
      snapped: false,
      rafId: null,
    };
    setResizingId(id);
    setResizePreviewSize(size);
    updateGuides([]);
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointer id
    }
  };

  const handleResizeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = resizeRef.current;
    if (!r) return;
    const rawW = r.origW + (e.clientX - r.startX);
    const rawH = r.origH + (e.clientY - r.startY);
    const neighbors = getNeighbors ? getNeighbors(r.id) : [];
    const mag = computeWidgetResizeMagneticSnap({
      posX: r.posX,
      posY: r.posY,
      rawW,
      rawH,
      neighbors,
      viewportW: viewportSize.w,
      viewportH: viewportSize.h,
    });
    const nextSize = { width: mag.width, height: mag.height };
    r.snapped = mag.snappedW || mag.snappedH;
    updateGuides(mag.guides);

    if (r.curSize.width === nextSize.width && r.curSize.height === nextSize.height) return;
    r.curSize = nextSize;

    if (r.rafId === null) {
      r.rafId = requestAnimationFrame(() => {
        if (resizeRef.current) {
          setResizePreviewSize(resizeRef.current.curSize);
          resizeRef.current.rafId = null;
        }
      });
    }
  };

  const handleResizeUp = () => {
    const r = resizeRef.current;
    if (!r) return;
    if (r.rafId !== null) cancelAnimationFrame(r.rafId);
    const targetW = r.snapped ? r.curSize.width : snapWidgetToGrid(r.curSize.width);
    const targetH = r.snapped ? r.curSize.height : snapWidgetToGrid(r.curSize.height);
    const finalSize = clampWidgetSize(
      targetW,
      targetH,
      r.posX,
      r.posY,
      viewportSize.w,
      viewportSize.h
    );
    resizeRef.current = null;
    setResizingId(null);
    setResizePreviewSize(null);
    updateGuides([]);
    onResizeWidget(r.id, finalSize);
  };

  const upDragRef = useRef(handlePointerUp);
  upDragRef.current = handlePointerUp;
  const upResizeRef = useRef(handleResizeUp);
  upResizeRef.current = handleResizeUp;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onGlobalRelease = () => {
      if (dragRef.current) upDragRef.current();
      if (resizeRef.current) upResizeRef.current();
    };
    window.addEventListener('pointerup', onGlobalRelease);
    window.addEventListener('pointercancel', onGlobalRelease);
    window.addEventListener('blur', onGlobalRelease);
    return () => {
      window.removeEventListener('pointerup', onGlobalRelease);
      window.removeEventListener('pointercancel', onGlobalRelease);
      window.removeEventListener('blur', onGlobalRelease);
    };
  }, []);

  return {
    draggingId,
    dragPreviewPos,
    resizingId,
    resizePreviewSize,
    magneticGuides,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleResizeDown,
    handleResizeMove,
    handleResizeUp,
  };
}
