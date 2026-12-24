import React from 'react';
import {
  Cable,
  Hammer,
  MousePointer2,
  Move,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { FloatingWindowState } from '../../../osgl/types';
import type {
  IsoBuildTemplate,
  IsoFacility,
  IsoToolMode,
} from '../domain/types';
import { getSpriteUrl } from '../engine/IsoTextureLoader';
import {
  IsoGlassCapsuleLayer,
  IsoGlassControlLayer,
} from './IsoGlassPrimitives';

export interface IsoBuildDockProps {
  toolMode: IsoToolMode;
  onChangeToolMode: (mode: IsoToolMode) => void;
  buildCatalog: readonly IsoBuildTemplate[];
  selectedTemplateId: string | null;
  onSelectTemplate: (templateId: string) => void;
  connectSourceLabel: string | null;
  minimizedWindows: readonly FloatingWindowState[];
  facilities: readonly IsoFacility[];
  onRestoreWindow: (windowId: string) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

const TOOLS: Array<{
  mode: IsoToolMode;
  label: string;
  icon: React.FC<{ size?: number }>;
}> = [
  { mode: 'select', label: 'Seç', icon: MousePointer2 },
  { mode: 'move', label: 'Taşı', icon: Move },
  { mode: 'connect', label: 'Bağla', icon: Cable },
  { mode: 'build', label: 'İnşa', icon: Hammer },
];

/**
 * ============================================================================
 * IsoGL — GAME BUILD & TOOL DOCK (Minimal Labels + Zoom + Minimized Pills)
 * ============================================================================
 */
export const IsoBuildDock: React.FC<IsoBuildDockProps> = ({
  toolMode,
  onChangeToolMode,
  buildCatalog,
  selectedTemplateId,
  onSelectTemplate,
  connectSourceLabel,
  minimizedWindows,
  facilities,
  onRestoreWindow,
  onZoomIn,
  onZoomOut,
}) => {
  const facilityById = new Map(facilities.map((f) => [f.id, f]));

  return (
    <div className="iso-dock-wrap" data-testid="isogl-build-dock">
      {toolMode === 'connect' && (
        <div
          className="iso-dock-hint iso-glass-control"
          data-glass-host=""
        >
          <IsoGlassControlLayer material="tinted" />
          <span>
            {connectSourceLabel
              ? `${connectSourceLabel} → Hedef binaya tıkla`
              : 'Kaynak binaya tıkla'}
          </span>
        </div>
      )}

      {toolMode === 'build' && buildCatalog.length > 0 && (
        <div
          className="iso-build-palette iso-glass-capsule"
          data-glass-host=""
        >
          <IsoGlassCapsuleLayer />
          <div
            className="iso-build-palette-track"
            role="listbox"
            aria-label="İnşa Kataloğu"
          >
            {buildCatalog.map((tpl) => {
              const active = tpl.templateId === selectedTemplateId;
              return (
                <button
                  key={tpl.templateId}
                  type="button"
                  role="option"
                  aria-selected={active}
                  data-glass-host={active ? '' : undefined}
                  className={`iso-build-item iso-glass-control ${active ? 'is-active' : ''}`}
                  onClick={() => onSelectTemplate(tpl.templateId)}
                >
                  {active && <IsoGlassControlLayer material="tinted" />}
                  <img
                    src={getSpriteUrl(tpl.spriteKey)}
                    alt=""
                    aria-hidden="true"
                    width={34}
                    height={34}
                  />
                  <span>{tpl.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {minimizedWindows.length > 0 && (
        <div className="iso-min-tray" aria-label="Küçültülen Pencereler">
          {minimizedWindows.map((win) => {
            const f = facilityById.get(win.appId);
            if (!f) return null;
            return (
              <button
                key={win.id}
                type="button"
                data-glass-host=""
                className="iso-min-pill iso-glass-control"
                onClick={() => onRestoreWindow(win.id)}
              >
                <IsoGlassControlLayer material="clear" />
                <span
                  className="iso-min-dot"
                  style={{ backgroundColor: f.accent }}
                  aria-hidden="true"
                />
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <nav
        className="iso-dock-bar iso-glass-capsule"
        data-glass-host=""
        aria-label="Harita Araçları"
      >
        <IsoGlassCapsuleLayer />
        {TOOLS.map(({ mode, label, icon: Icon }) => {
          const active = toolMode === mode;
          return (
            <button
              key={mode}
              type="button"
              data-glass-host={active ? '' : undefined}
              className={`iso-tool-btn iso-glass-control ${active ? 'is-active' : ''}`}
              onClick={() => onChangeToolMode(mode)}
              data-testid={`isogl-tool-${mode}`}
            >
              {active && <IsoGlassControlLayer material="tinted" />}
              <Icon size={15} />
              <span>{label}</span>
            </button>
          );
        })}

        <span className="iso-dock-sep" aria-hidden="true" />

        <button
          type="button"
          data-glass-host=""
          className="iso-icon-btn iso-glass-control"
          onClick={onZoomOut}
          aria-label="Uzaklaştır"
          title="Uzaklaştır"
        >
          <IsoGlassControlLayer material="clear" />
          <ZoomOut size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          data-glass-host=""
          className="iso-icon-btn iso-glass-control"
          onClick={onZoomIn}
          aria-label="Yakınlaştır"
          title="Yakınlaştır"
        >
          <IsoGlassControlLayer material="clear" />
          <ZoomIn size={15} aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
};
