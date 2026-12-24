import React, { useRef } from 'react';
import {
  ArrowRight,
  Maximize2,
  Minimize2,
  Minus,
  Trash2,
  X,
} from 'lucide-react';
import type {
  IsoFacility,
  IsoFacilityModule,
  IsoGameWindowState,
  IsoProcessLink,
} from '../domain/types';
import {
  canRemoveFacility,
  getConnectedFacilities,
} from '../domain/isoWorldRules';
import { getSpriteUrl } from '../engine/IsoTextureLoader';

export interface IsoGameWindowProps {
  win: IsoGameWindowState;
  facility: IsoFacility;
  allFacilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onMove: (x: number, y: number) => void;
  onSelectModule: (moduleId: string) => void;
  onOpenConnected: (facility: IsoFacility) => void;
  onRemoveFacility: (facilityId: string) => void;
  renderModuleContent?: (
    facility: IsoFacility,
    activeModule: IsoFacilityModule,
  ) => React.ReactNode;
}

/**
 * ============================================================================
 * IsoGL — DRAGGABLE STRATEGY-GAME FLOATING WINDOW
 * ============================================================================
 */
export const IsoGameWindow: React.FC<IsoGameWindowProps> = ({
  win,
  facility,
  allFacilities,
  links,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onMove,
  onSelectModule,
  onOpenConnected,
  onRemoveFacility,
  renderModuleContent,
}) => {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  if (win.minimized) return null;

  const activeModule =
    facility.modules.find((m) => m.id === win.activeModuleId) ??
    facility.modules[0];
  const connected = getConnectedFacilities(facility.id, allFacilities, links);
  const removable = canRemoveFacility(facility);

  const onHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (win.maximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
  };

  const onHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const nx = Math.max(8, dragRef.current.origX + (e.clientX - dragRef.current.startX));
    const ny = Math.max(58, dragRef.current.origY + (e.clientY - dragRef.current.startY));
    onMove(nx, ny);
  };

  const onHeaderPointerUp = () => {
    dragRef.current = null;
  };

  const style: React.CSSProperties = win.maximized
    ? { zIndex: win.zIndex }
    : {
        left: `${win.x}px`,
        top: `${win.y}px`,
        width: `${win.width}px`,
        zIndex: win.zIndex,
      };

  return (
    <section
      className={`iso-game-window ${win.maximized ? 'is-maximized' : ''}`}
      style={style}
      onPointerDown={onFocus}
      role="dialog"
      aria-label={facility.label}
      data-testid={`isogl-window-${facility.id}`}
    >
      <div
        className="iso-win-header"
        style={{ '--iso-win-accent': facility.accent } as React.CSSProperties}
        onPointerDown={onHeaderPointerDown}
        onPointerMove={onHeaderPointerMove}
        onPointerUp={onHeaderPointerUp}
      >
        <div className="iso-win-title-group">
          <img
            src={getSpriteUrl(facility.spriteKey)}
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            className="iso-win-sprite"
          />
          <span className={`iso-led is-${facility.status}`} aria-hidden="true" />
          <strong className="iso-win-title">{facility.label}</strong>
          <span className="iso-win-code">{facility.code}</span>
        </div>

        <div className="iso-win-controls">
          {removable && (
            <button
              type="button"
              className="iso-win-btn is-danger"
              onClick={() => {
                onRemoveFacility(facility.id);
                onClose();
              }}
              aria-label="Birim Kaldır"
              title="Birim Kaldır"
            >
              <Trash2 size={13} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="iso-win-btn"
            onClick={onMinimize}
            aria-label="Küçült"
            title="Küçült"
          >
            <Minus size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="iso-win-btn"
            onClick={onMaximize}
            aria-label={win.maximized ? 'Normal Boyut' : 'Büyüt'}
            title={win.maximized ? 'Normal Boyut' : 'Büyüt'}
          >
            {win.maximized ? (
              <Minimize2 size={13} aria-hidden="true" />
            ) : (
              <Maximize2 size={13} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className="iso-win-btn"
            onClick={onClose}
            aria-label="Kapat"
            title="Kapat"
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      {facility.modules.length > 1 && (
        <div className="iso-win-tabs" role="tablist">
          {facility.modules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={mod.id === activeModule?.id}
              className={`iso-win-tab ${mod.id === activeModule?.id ? 'is-active' : ''}`}
              onClick={() => onSelectModule(mod.id)}
            >
              {mod.label}
            </button>
          ))}
        </div>
      )}

      <div className="iso-win-body">
        {activeModule && renderModuleContent ? (
          renderModuleContent(facility, activeModule)
        ) : activeModule ? (
          <>
            <div className="iso-kpi-strip">
              {activeModule.metrics.map((m) => (
                <div
                  key={m.label}
                  className={`iso-kpi-card is-${m.tone ?? 'neutral'}`}
                >
                  <span className="iso-kpi-label">{m.label}</span>
                  <strong className="iso-kpi-val">{m.value}</strong>
                </div>
              ))}
            </div>

            <div className="iso-row-list">
              {activeModule.items.map((item) => (
                <div key={item.id} className="iso-row-item">
                  <div className="iso-row-top">
                    <span className={`iso-led is-${item.status}`} aria-hidden="true" />
                    <span className="iso-row-title">{item.title}</span>
                    <span className="iso-row-meta">{item.meta}</span>
                  </div>
                  {typeof item.progress === 'number' && (
                    <div className="iso-bar-track">
                      <div
                        className="iso-bar-fill"
                        style={{
                          width: `${item.progress}%`,
                          backgroundColor: facility.accent,
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        ) : null}

        {connected.length > 0 && (
          <div className="iso-win-links">
            <span className="iso-win-links-label">Bağlı Hatlar</span>
            <div className="iso-win-links-list">
              {connected.map(({ link, target, direction }) => (
                <button
                  key={link.id}
                  type="button"
                  className="iso-link-chip"
                  onClick={() => onOpenConnected(target)}
                >
                  <span>{direction === 'out' ? '→' : '←'}</span>
                  <span>{target.label}</span>
                  <span className="iso-link-tag">{link.label}</span>
                  <ArrowRight size={11} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
