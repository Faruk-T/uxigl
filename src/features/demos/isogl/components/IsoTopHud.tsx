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
import type { IsoBlueprint } from '../domain/types';
import { getSpriteUrl } from '../engine/IsoTextureLoader';

export interface IsoTopHudProps {
  blueprints: readonly IsoBlueprint[];
  activeBlueprint: IsoBlueprint;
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
      <div className="iso-hud-group iso-hud-brand">
        <img
          src={getSpriteUrl('iso-uxigl-logo')}
          alt="uxiGL"
          width={22}
          height={22}
          className="iso-brand-logo"
        />
        <span className="iso-status-led" aria-hidden="true" />
        <strong className="iso-brand-name">IsoGL</strong>
        <span className="iso-hud-chip">{isWebGL ? 'WebGL' : '2D'}</span>
        <span className="iso-hud-stat">{facilityCount} Birim</span>
        <span className="iso-hud-stat">{linkCount} Hat</span>
      </div>

      {blueprints.length > 1 && (
        <div className="iso-hud-group iso-hud-switcher" role="tablist" aria-label="Domain Şablonu">
          {blueprints.map((bp) => (
            <button
              key={bp.id}
              type="button"
              role="tab"
              aria-selected={bp.id === activeBlueprint.id}
              className={`iso-hud-tab ${bp.id === activeBlueprint.id ? 'is-active' : ''}`}
              onClick={() => onSelectBlueprint(bp.id)}
            >
              <Layers size={13} aria-hidden="true" />
              <span>{bp.shortLabel}</span>
            </button>
          ))}
        </div>
      )}

      <div className="iso-hud-group iso-hud-actions">
        <button
          type="button"
          className={`iso-icon-btn ${settingsOpen ? 'is-active' : ''}`}
          onClick={onToggleSettings}
          aria-label="Görünüm Ayarları"
          aria-haspopup="dialog"
          aria-expanded={settingsOpen}
          title="Görünüm Ayarları"
          data-testid="isogl-settings-toggle"
        >
          <Settings size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`iso-icon-btn ${widgetsVisible ? 'is-active' : ''}`}
          onClick={onToggleWidgets}
          aria-label="Widget’lar"
          title="OSGL Widget’ları"
          data-testid="isogl-widgets-toggle"
        >
          <LayoutGrid size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="iso-icon-btn"
          onClick={onFocusCenter}
          aria-label="Merkeze Odaklan"
          title="Merkeze Odaklan"
        >
          <Crosshair size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="iso-icon-btn"
          onClick={onResetWorld}
          aria-label="Haritayı Sıfırla"
          title="Haritayı Sıfırla"
        >
          <RotateCcw size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="iso-icon-btn"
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
          className="iso-icon-btn"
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
