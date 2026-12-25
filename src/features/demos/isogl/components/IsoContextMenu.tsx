import React, { useEffect } from 'react';
import {
  Cable,
  Crosshair,
  Expand,
  ExternalLink,
  Hammer,
  LayoutGrid,
  Minimize2,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type { IsoFacility, IsoGridSpan } from '../domain/types';
import { canRemoveFacility, getFacilitySpan } from '../domain/isoWorldRules';
import { IsoGlassCapsuleLayer } from './IsoGlassPrimitives';

export interface IsoContextMenuState {
  x: number;
  y: number;
  facility: IsoFacility | null;
}

export interface IsoContextMenuProps {
  menu: IsoContextMenuState;
  gridRadius: number;
  widgetsVisible: boolean;
  onClose: () => void;
  onOpenFacility: (facility: IsoFacility) => void;
  onResizeSpan: (facilityId: string, span: IsoGridSpan) => void;
  onStartConnect: (facility: IsoFacility) => void;
  onFocusFacility: (facility: IsoFacility) => void;
  onRemoveFacility: (facilityId: string) => void;
  onResizeGrid: (delta: 1 | -1) => void;
  onToggleWidgets: () => void;
  onEnterBuildMode: () => void;
  onFocusCenter: () => void;
  onResetWorld: () => void;
}

const SPANS: IsoGridSpan[] = [1, 2, 3];

/**
 * ============================================================================
 * IsoGL — RIGHT-CLICK CONTEXT MENU (Span 1x1/2x2/3x3, Grid Resize & Widgets)
 * ============================================================================
 */
export const IsoContextMenu: React.FC<IsoContextMenuProps> = ({
  menu,
  gridRadius,
  widgetsVisible,
  onClose,
  onOpenFacility,
  onResizeSpan,
  onStartConnect,
  onFocusFacility,
  onRemoveFacility,
  onResizeGrid,
  onToggleWidgets,
  onEnterBuildMode,
  onFocusCenter,
  onResetWorld,
}) => {
  useEffect(() => {
    const close = () => onClose();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const safeX =
    typeof window !== 'undefined'
      ? Math.min(menu.x, window.innerWidth - 220)
      : menu.x;
  const safeY =
    typeof window !== 'undefined'
      ? Math.min(menu.y, window.innerHeight - 260)
      : menu.y;

  return (
    <div
      className="iso-context-menu iso-glass-capsule"
      data-glass-host=""
      style={{ left: Math.max(8, safeX), top: Math.max(8, safeY) }}
      role="menu"
      data-testid="isogl-context-menu"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <IsoGlassCapsuleLayer />
      {menu.facility ? (
        <>
          <div className="iso-ctx-header">
            <span>{menu.facility.label}</span>
            <span className="iso-ctx-code">
              {getFacilitySpan(menu.facility)}×{getFacilitySpan(menu.facility)}
            </span>
          </div>

          <button
            type="button"
            role="menuitem"
            className="iso-ctx-item"
            onClick={() => {
              onOpenFacility(menu.facility!);
              onClose();
            }}
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>Pencereyi Aç</span>
          </button>

          <div className="iso-ctx-span-row" role="group" aria-label="Grid Boyutu">
            <span className="iso-ctx-span-label">Alan</span>
            <div className="iso-ctx-span-pills">
              {SPANS.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  className={`iso-ctx-span-btn ${getFacilitySpan(menu.facility!) === sp ? 'is-active' : ''}`}
                  data-testid={`isogl-ctx-span-${sp}`}
                  onClick={() => {
                    onResizeSpan(menu.facility!.id, sp);
                    onClose();
                  }}
                >
                  {sp}×{sp}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            role="menuitem"
            className="iso-ctx-item"
            onClick={() => {
              onStartConnect(menu.facility!);
              onClose();
            }}
          >
            <Cable size={14} aria-hidden="true" />
            <span>Hat Bağla</span>
          </button>

          <button
            type="button"
            role="menuitem"
            className="iso-ctx-item"
            onClick={() => {
              onFocusFacility(menu.facility!);
              onClose();
            }}
          >
            <Crosshair size={14} aria-hidden="true" />
            <span>Odakla</span>
          </button>

          {canRemoveFacility(menu.facility) && (
            <>
              <div className="iso-ctx-sep" />
              <button
                type="button"
                role="menuitem"
                className="iso-ctx-item is-danger"
                onClick={() => {
                  onRemoveFacility(menu.facility!.id);
                  onClose();
                }}
              >
                <Trash2 size={14} aria-hidden="true" />
                <span>Kaldır</span>
              </button>
            </>
          )}
        </>
      ) : (
        <>
          <div className="iso-ctx-header">
            <span>İzometrik Alan</span>
            <span className="iso-ctx-code">
              {gridRadius * 2 + 1}×{gridRadius * 2 + 1}
            </span>
          </div>

          <button
            type="button"
            role="menuitem"
            className="iso-ctx-item"
            data-testid="isogl-ctx-grid-expand"
            onClick={() => {
              onResizeGrid(1);
              onClose();
            }}
          >
            <Expand size={14} aria-hidden="true" />
            <span>Grid Alanını Büyüt (+1)</span>
          </button>

          <button
            type="button"
            role="menuitem"
            className="iso-ctx-item"
            data-testid="isogl-ctx-grid-shrink"
            onClick={() => {
              onResizeGrid(-1);
              onClose();
            }}
          >
            <Minimize2 size={14} aria-hidden="true" />
            <span>Grid Alanını Küçült (-1)</span>
          </button>

          <div className="iso-ctx-sep" />

          <button
            type="button"
            role="menuitem"
            className="iso-ctx-item"
            onClick={() => {
              onToggleWidgets();
              onClose();
            }}
          >
            <LayoutGrid size={14} aria-hidden="true" />
            <span>{widgetsVisible ? 'Widget’ları Gizle' : 'Widget’ları Göster'}</span>
          </button>

          <button
            type="button"
            role="menuitem"
            className="iso-ctx-item"
            onClick={() => {
              onEnterBuildMode();
              onClose();
            }}
          >
            <Hammer size={14} aria-hidden="true" />
            <span>Yeni Modül Ekle</span>
          </button>

          <button
            type="button"
            role="menuitem"
            className="iso-ctx-item"
            onClick={() => {
              onFocusCenter();
              onClose();
            }}
          >
            <Crosshair size={14} aria-hidden="true" />
            <span>Merkeze Odakla</span>
          </button>

          <button
            type="button"
            role="menuitem"
            className="iso-ctx-item"
            onClick={() => {
              onResetWorld();
              onClose();
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Haritayı Sıfırla</span>
          </button>
        </>
      )}
    </div>
  );
};
