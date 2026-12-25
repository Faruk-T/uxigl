import React from 'react';
import {
  Crosshair,
  Gauge,
  LayoutGrid,
  Layers,
  Lock,
  LogOut,
  Moon,
  RotateCcw,
  Settings,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassTabs,
} from '../../../../components/liquid-glass';
import type { QualityMode } from '../../osgl/types';
import type { IsoBlueprint, IsoBrandLogoConfig } from '../domain/types';
import { getSpriteUrl } from '../engine/IsoTextureLoader';
import { IsoGlassCapsuleLayer } from './IsoGlassPrimitives';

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
  qualityMode?: QualityMode;
  onChangeQualityMode?: (mode: QualityMode) => void;
  onToggleWidgets: () => void;
  onToggleSettings: () => void;
  onSelectBlueprint: (id: string) => void;
  onToggleTheme: () => void;
  onFocusCenter: () => void;
  onResetWorld: () => void;
  onLockScreen?: () => void;
  onLock: () => void;
}

/**
 * ============================================================================
 * IsoGL — MINIMAL TACTICAL TOP HUD (Quality: Liquid Glass, Performance: CSS)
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
  qualityMode = 'quality',
  onChangeQualityMode,
  onToggleWidgets,
  onToggleSettings,
  onSelectBlueprint,
  onToggleTheme,
  onFocusCenter,
  onResetWorld,
  onLockScreen,
  onLock,
}) => {
  const isQuality = qualityMode === 'quality';
  const brandName = brandLogo?.name ?? 'IsoGL';
  const brandLogoSrc =
    brandLogo?.src ?? getSpriteUrl(brandLogo?.spriteKey ?? 'iso-uxigl-logo');

  return (
    <header className="iso-top-hud" data-testid="isogl-top-hud">
      <div
        className={`iso-hud-group iso-hud-brand ${isQuality ? 'iso-glass-capsule' : ''}`}
        data-glass-host={isQuality ? '' : undefined}
      >
        {isQuality && <IsoGlassCapsuleLayer />}
        <img
          src={brandLogoSrc}
          alt={brandName}
          width={48}
          height={48}
          className="iso-brand-logo"
          data-testid="isogl-hud-logo"
        />
        <span
          style={{
            display: 'flex',
            flexDirection: 'column',
            lineHeight: 1.05,
            justifyContent: 'center',
          }}
        >
          <strong className="iso-brand-name">{brandName}</strong>
          <span
            style={{
              fontSize: 9.5,
              fontWeight: 600,
              color: 'var(--iso-text-muted)',
              letterSpacing: '0.02em',
            }}
          >
            v3.6
          </span>
        </span>
        <span className="iso-hud-chip">{isWebGL ? 'WebGL' : '2D'}</span>
        <span className="iso-hud-stat">{facilityCount} Birim</span>
        <span className="iso-hud-stat">{linkCount} Hat</span>
      </div>

      {blueprints.length > 1 && (
        isQuality ? (
          <div className="iso-hud-glass-slot">
            <GlassTabs
              aria-label="Domain Şablonu"
              size="sm"
              surface="hybrid"
              value={activeBlueprint.id}
              onValueChange={onSelectBlueprint}
              options={blueprints.map((bp) => ({
                value: bp.id,
                label: bp.shortLabel,
                icon: <Layers size={13} aria-hidden="true" />,
              }))}
            />
          </div>
        ) : (
          <div
            className="iso-hud-group iso-hud-switcher"
            role="tablist"
            aria-label="Domain Şablonu"
          >
            {blueprints.map((bp) => {
              const active = bp.id === activeBlueprint.id;
              return (
                <button
                  key={bp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`iso-hud-tab ${active ? 'is-active' : ''}`}
                  onClick={() => onSelectBlueprint(bp.id)}
                >
                  <Layers size={13} aria-hidden="true" />
                  <span>{bp.shortLabel}</span>
                </button>
              );
            })}
          </div>
        )
      )}

      {isQuality ? (
        <div className="iso-hud-glass-slot">
          <GlassButtonGroup size="sm" aria-label="IsoGL Kontrolleri">
            {onChangeQualityMode && (
              <GlassButtonGroupItem
                type="button"
                onClick={() => onChangeQualityMode('performance')}
                aria-label="Performans Moduna Geç"
                title="Kalite Modu (Liquid Glass) — Performans moduna geç"
                data-testid="isogl-quality-toggle"
              >
                <Sparkles size={14} aria-hidden="true" />
              </GlassButtonGroupItem>
            )}
            <GlassButtonGroupItem
              type="button"
              onClick={onToggleSettings}
              aria-label="Görünüm Ayarları"
              aria-haspopup="dialog"
              aria-expanded={settingsOpen}
              title="Görünüm Ayarları"
              data-testid="isogl-settings-toggle"
            >
              <Settings size={14} aria-hidden="true" />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem
              type="button"
              onClick={onToggleWidgets}
              aria-label="Widget’lar"
              title="OSGL Widget’ları"
              data-testid="isogl-widgets-toggle"
            >
              <LayoutGrid size={14} aria-hidden="true" />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem
              type="button"
              onClick={onFocusCenter}
              aria-label="Merkeze Odaklan"
              title="Merkeze Odaklan"
            >
              <Crosshair size={14} aria-hidden="true" />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem
              type="button"
              onClick={onResetWorld}
              aria-label="Haritayı Sıfırla"
              title="Haritayı Sıfırla"
            >
              <RotateCcw size={14} aria-hidden="true" />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Açık Tema' : 'Koyu Tema'}
              title={isDark ? 'Açık Tema' : 'Koyu Tema'}
            >
              {isDark ? (
                <Sun size={14} aria-hidden="true" />
              ) : (
                <Moon size={14} aria-hidden="true" />
              )}
            </GlassButtonGroupItem>
            {onLockScreen && (
              <GlassButtonGroupItem
                type="button"
                onClick={onLockScreen}
                aria-label="Oturumu Kilitle"
                title="Oturumu Kilitle"
                data-testid="isogl-lock-btn"
              >
                <Lock size={14} aria-hidden="true" />
              </GlassButtonGroupItem>
            )}
            <GlassButtonGroupItem
              type="button"
              onClick={onLock}
              aria-label="Giriş Ekranı"
              title="Giriş Ekranı"
            >
              <LogOut size={14} aria-hidden="true" />
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </div>
      ) : (
        <div className="iso-hud-group iso-hud-actions">
          {onChangeQualityMode && (
            <button
              type="button"
              className="iso-icon-btn"
              onClick={() => onChangeQualityMode('quality')}
              aria-label="Kalite Moduna Geç"
              title="Performans Modu — Liquid Glass Kalite moduna geç"
              data-testid="isogl-quality-toggle"
            >
              <Gauge size={15} aria-hidden="true" />
            </button>
          )}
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
          {onLockScreen && (
            <button
              type="button"
              className="iso-icon-btn"
              onClick={onLockScreen}
              aria-label="Oturumu Kilitle"
              title="Oturumu Kilitle"
              data-testid="isogl-lock-btn"
            >
              <Lock size={15} aria-hidden="true" />
            </button>
          )}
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
      )}
    </header>
  );
};
