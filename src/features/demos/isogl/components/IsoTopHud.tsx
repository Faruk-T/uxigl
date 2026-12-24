import React from 'react';
import {
  Crosshair,
  LayoutGrid,
  Layers,
  LogOut,
  Moon,
  RotateCcw,
  Settings,
  Sun,
} from 'lucide-react';
import type { IsoBlueprint, IsoBrandLogoConfig } from '../domain/types';
import { resolveBrandLogoUrl } from '../engine/IsoTextureLoader';
import {
  IsoGlassCapsuleLayer,
  IsoGlassControlLayer,
} from './IsoGlassPrimitives';

export interface IsoTopHudProps {
  blueprints: readonly IsoBlueprint[];
  activeBlueprint: IsoBlueprint;
  brandLogo?: IsoBrandLogoConfig;
  facilityCount: number;
  linkCount: number;
  isDark: boolean;
  isWebGL: boolean;
  widgetsVisible: boolean;
  settingsOpen: boolean;
  onToggleWidgets: () => void;
  onToggleSettings: () => void;
  onSelectBlueprint: (id: string) => void;
  onToggleTheme: () => void;
  onFocusCenter: () => void;
  onResetWorld: () => void;
  onLock: () => void;
}

/**
 * ============================================================================
 * IsoGL — MINIMAL TACTICAL TOP HUD
 * ============================================================================
 */
export const IsoTopHud: React.FC<IsoTopHudProps> = ({
  blueprints,
  activeBlueprint,
  brandLogo,
  facilityCount,
  linkCount,
  isDark,
  isWebGL,
  widgetsVisible,
  settingsOpen,
  onToggleWidgets,
  onToggleSettings,
  onSelectBlueprint,
  onToggleTheme,
  onFocusCenter,
  onResetWorld,
  onLock,
}) => {
  return (
    <header className="iso-top-hud" data-testid="isogl-top-hud">
      <div className="iso-hud-group iso-hud-brand iso-glass-capsule" data-glass-host="">
        <IsoGlassCapsuleLayer />
        <img
          src={resolveBrandLogoUrl(brandLogo)}
          alt={brandLogo?.name ?? 'uxiGL'}
          width={22}
          height={22}
          className="iso-brand-logo"
          data-testid="isogl-hud-logo"
        />
        <span className="iso-status-led" aria-hidden="true" />
        <strong className="iso-brand-name">{brandLogo?.name ?? 'IsoGL'}</strong>
        <span className="iso-hud-chip">{isWebGL ? 'WebGL' : '2D'}</span>
        <span className="iso-hud-stat">{facilityCount} Birim</span>
        <span className="iso-hud-stat">{linkCount} Hat</span>
      </div>

      {blueprints.length > 1 && (
        <div
          className="iso-hud-group iso-hud-switcher iso-glass-capsule"
          data-glass-host=""
          role="tablist"
          aria-label="Domain Şablonu"
        >
          <IsoGlassCapsuleLayer />
          {blueprints.map((bp) => {
            const active = bp.id === activeBlueprint.id;
            return (
              <button
                key={bp.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-glass-host={active ? '' : undefined}
                className={`iso-hud-tab iso-glass-control ${active ? 'is-active' : ''}`}
                onClick={() => onSelectBlueprint(bp.id)}
              >
                {active && <IsoGlassControlLayer material="tinted" />}
                <Layers size={13} aria-hidden="true" />
                <span>{bp.shortLabel}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="iso-hud-group iso-hud-actions iso-glass-capsule" data-glass-host="">
        <IsoGlassCapsuleLayer />
        <button
          type="button"
          data-glass-host={settingsOpen ? '' : undefined}
          className={`iso-icon-btn iso-glass-control ${settingsOpen ? 'is-active' : ''}`}
          onClick={onToggleSettings}
          aria-label="Görünüm Ayarları"
          aria-haspopup="dialog"
          aria-expanded={settingsOpen}
          title="Görünüm Ayarları"
          data-testid="isogl-settings-toggle"
        >
          {settingsOpen && <IsoGlassControlLayer material="tinted" />}
          <Settings size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          data-glass-host={widgetsVisible ? '' : undefined}
          className={`iso-icon-btn iso-glass-control ${widgetsVisible ? 'is-active' : ''}`}
          onClick={onToggleWidgets}
          aria-label="Widget’lar"
          title="OSGL Widget’ları"
          data-testid="isogl-widgets-toggle"
        >
          {widgetsVisible && <IsoGlassControlLayer material="tinted" />}
          <LayoutGrid size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="iso-icon-btn iso-glass-control"
          onClick={onFocusCenter}
          aria-label="Merkeze Odaklan"
          title="Merkeze Odaklan"
        >
          <Crosshair size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="iso-icon-btn iso-glass-control"
          onClick={onResetWorld}
          aria-label="Haritayı Sıfırla"
          title="Haritayı Sıfırla"
        >
          <RotateCcw size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="iso-icon-btn iso-glass-control"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Açık Tema' : 'Koyu Tema'}
          title={isDark ? 'Açık Tema' : 'Koyu Tema'}
        >
          {isDark ? (
            <Sun size={15} aria-hidden="true" />
          ) : (
            <Moon size={15} aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          className="iso-icon-btn iso-glass-control"
          onClick={onLock}
          aria-label="Giriş Ekranı"
          title="Giriş Ekranı"
        >
          <LogOut size={15} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
};
