import type React from 'react';
import { useRef, useState } from 'react';
import { toLogicalPoint } from './displayScaleUtils';
import type { OSDesktopWidgetDefinition, WidgetPosition, WidgetSize } from './types';
import {
  clampWidgetPosition,
  clampWidgetSize,
  snapWidgetToGrid,
} from './widgetLayout';

/**
 * Etkileşim katmanı: masaüstü widget'ları için sürükleme (drag) ve boyutlandırma (resize) kancası.
 * Görsel bileşen içermez (SRP).
 */
export function useWidgetDragResize({
  viewportSize,
  onMoveWidget,
  onResizeWidget,
}: {
  viewportSize: { w: number; h: number };
  onMoveWidget: (id: string, pos: WidgetPosition) => void;
  onResizeWidget: (id: string, size: WidgetSize) => void;
}) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragPreviewPos, setDragPreviewPos] = useState<WidgetPosition | null>(null);
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    width: number;
    height: number;
    lastPos: WidgetPosition;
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
    lastSize: WidgetSize;
  } | null>(null);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    def: OSDesktopWidgetDefinition,
    curPos: WidgetPosition,
    curSize: WidgetSize
  ) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('input') ||
      target.closest('textarea') ||
      target.closest('select') ||
      target.closest('a') ||
      target.closest('[data-widget-resize]')
    ) {
      return;
    }
    e.stopPropagation();
    const pt = toLogicalPoint(e.clientX, e.clientY);
    dragRef.current = {
      id: def.id,
      startX: pt.x,
      startY: pt.y,
      origX: curPos.x,
      origY: curPos.y,
      width: curSize.width,
      height: curSize.height,
      lastPos: curPos,
    };
    setDraggingId(def.id);
    setDragPreviewPos(curPos);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const pt = toLogicalPoint(e.clientX, e.clientY);
    const nextPos = clampWidgetPosition(
      d.origX + (pt.x - d.startX),
      d.origY + (pt.y - d.startY),
      d.width,
      d.height,
      viewportSize.w,
      viewportSize.h
    );
    d.lastPos = nextPos;
    setDragPreviewPos(nextPos);
  };

  const handlePointerUp = () => {
    const d = dragRef.current;
    if (!d) return;
    const finalPos = clampWidgetPosition(
      snapWidgetToGrid(d.lastPos.x),
      snapWidgetToGrid(d.lastPos.y),
      d.width,
      d.height,
      viewportSize.w,
      viewportSize.h
    );
    dragRef.current = null;
    setDraggingId(null);
    setDragPreviewPos(null);
    onMoveWidget(d.id, finalPos);
  };

  const handleResizeDown = (
    e: React.PointerEvent<HTMLDivElement>,
    id: string,
    pos: WidgetPosition,
    size: WidgetSize
  ) => {
    e.stopPropagation();
    const pt = toLogicalPoint(e.clientX, e.clientY);
    resizeRef.current = {
      id,
      startX: pt.x,
      startY: pt.y,
      origW: size.width,
      origH: size.height,
      posX: pos.x,
      posY: pos.y,
      lastSize: size,
    };
    setResizingId(id);
    setResizePreviewSize(size);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleResizeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = resizeRef.current;
    if (!r) return;
    const pt = toLogicalPoint(e.clientX, e.clientY);
    const nextSize = clampWidgetSize(
      r.origW + (pt.x - r.startX),
      r.origH + (pt.y - r.startY),
      r.posX,
      r.posY,
      viewportSize.w,
      viewportSize.h
    );
    r.lastSize = nextSize;
    setResizePreviewSize(nextSize);
  };

  const handleResizeUp = () => {
    const r = resizeRef.current;
    if (!r) return;
    const finalSize = clampWidgetSize(
      snapWidgetToGrid(r.lastSize.width),
      snapWidgetToGrid(r.lastSize.height),
      r.posX,
      r.posY,
      viewportSize.w,
      viewportSize.h
    );
    resizeRef.current = null;
    setResizingId(null);
    setResizePreviewSize(null);
    onResizeWidget(r.id, finalSize);
  };

  return {
    draggingId,
    dragPreviewPos,
    resizingId,
    resizePreviewSize,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleResizeDown,
    handleResizeMove,
    handleResizeUp,
  };
}
