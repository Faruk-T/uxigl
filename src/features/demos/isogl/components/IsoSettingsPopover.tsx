import React, { useEffect } from 'react';
import {
  Eye,
  EyeOff,
  Minus,
  MousePointerClick,
  Plus,
  X,
} from 'lucide-react';
import type { QualityMode } from '../../osgl/types';
import {
  ISO_MAX_GRID_RADIUS,
  ISO_MIN_GRID_RADIUS,
} from '../domain/isoWorldRules';
import type { IsoLabelVisibility } from '../domain/types';
import { IsoGlassCapsuleLayer } from './IsoGlassPrimitives';

export interface IsoSettingsPopoverProps {
  labelVisibility: IsoLabelVisibility;
  onChangeLabelVisibility: (mode: IsoLabelVisibility) => void;
  widgetsVisible: boolean;
  onToggleWidgets: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  qualityMode: QualityMode;
  onChangeQualityMode: (mode: QualityMode) => void;
  gridRadius: number;
  onResizeGrid: (delta: 1 | -1) => void;
  onClose: () => void;
}

interface LabelModeOption {
  value: IsoLabelVisibility;
  label: string;
  hint: string;
  icon: React.FC<{ size?: number }>;
}

const LABEL_MODE_OPTIONS: readonly LabelModeOption[] = [
  {
    value: 'hover',
    label: 'Üstüne Gelince',
    hint: 'Yalnızca fareyle üzerine gelinen veya bağlanan modülün etiketi görünür.',
    icon: MousePointerClick,
  },
  {
    value: 'always',
    label: 'Her Zaman',
    hint: 'Haritadaki tüm modüllerin isim ve durum etiketleri sürekli açık kalır.',
    icon: Eye,
  },
  {
    value: 'hidden',
    label: 'Gizli',
    hint: 'Tüm modül etiketleri gizlenir; yalnızca 3B izometrik nesneler görünür.',
    icon: EyeOff,
  },
];

/**
 * ============================================================================
 * IsoGL — MAP & DISPLAY SETTINGS POPOVER
 * ============================================================================
 */
export const IsoSettingsPopover: React.FC<IsoSettingsPopoverProps> = ({
  labelVisibility,
  onChangeLabelVisibility,
  widgetsVisible,
  onToggleWidgets,
  isDark,
  onToggleTheme,
  qualityMode,
  onChangeQualityMode,
  gridRadius,
  onResizeGrid,
  onClose,
}) => {
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target;
      if (
        target instanceof Element &&
        target.closest('[data-testid="isogl-settings-toggle"]')
      ) {
        return;
      }
      onClose();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const activeHint =
    LABEL_MODE_OPTIONS.find((opt) => opt.value === labelVisibility)?.hint ?? '';
  const gridSpan = gridRadius * 2 + 1;

  return (
    <section
      className="iso-settings-popover iso-glass-capsule"
      data-glass-host=""
      role="dialog"
      aria-label="IsoGL Görünüm Ayarları"
      data-testid="isogl-settings-popover"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <IsoGlassCapsuleLayer />
      <div className="iso-settings-header">
        <strong className="iso-settings-title">Görünüm Ayarları</strong>
        <button
          type="button"
          className="iso-settings-close"
          onClick={onClose}
          aria-label="Ayarları Kapat"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="iso-settings-section">
        <span className="iso-settings-label" id="iso-label-visibility-heading">
          Modül Etiketleri
        </span>
        <div
          className="iso-settings-segment"
          role="radiogroup"
          aria-labelledby="iso-label-visibility-heading"
        >
          {LABEL_MODE_OPTIONS.map(({ value, label, icon: Icon }) => {
            const active = labelVisibility === value;
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={active}
                className={`iso-settings-seg-btn ${active ? 'is-active' : ''}`}
                data-testid={`isogl-label-mode-${value}`}
                onClick={() => onChangeLabelVisibility(value)}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
        <p className="iso-settings-hint">{activeHint}</p>
      </div>

      <div className="iso-settings-divider" />

      <div className="iso-settings-row">
        <span className="iso-settings-row-label">OSGL Widget’ları</span>
        <button
          type="button"
          role="switch"
          aria-checked={widgetsVisible}
          className={`iso-settings-switch ${widgetsVisible ? 'is-on' : ''}`}
          onClick={onToggleWidgets}
        >
          <span className="iso-settings-switch-thumb" aria-hidden="true" />
        </button>
      </div>

      <div className="iso-settings-row">
        <span className="iso-settings-row-label">Tema</span>
        <div className="iso-settings-mini-group" role="group" aria-label="Tema">
          <button
            type="button"
            className={`iso-settings-mini-btn ${!isDark ? 'is-active' : ''}`}
            onClick={() => {
              if (isDark) onToggleTheme();
            }}
          >
            Açık
          </button>
          <button
            type="button"
            className={`iso-settings-mini-btn ${isDark ? 'is-active' : ''}`}
            onClick={() => {
              if (!isDark) onToggleTheme();
            }}
          >
            Koyu
          </button>
        </div>
      </div>

      <div className="iso-settings-row">
        <span className="iso-settings-row-label">Grafik Modu</span>
        <div
          className="iso-settings-mini-group"
          role="group"
          aria-label="Grafik Modu"
        >
          <button
            type="button"
            className={`iso-settings-mini-btn ${qualityMode === 'quality' ? 'is-active' : ''}`}
            onClick={() => onChangeQualityMode('quality')}
          >
            Kalite
          </button>
          <button
            type="button"
            className={`iso-settings-mini-btn ${qualityMode === 'performance' ? 'is-active' : ''}`}
            onClick={() => onChangeQualityMode('performance')}
          >
            Performans
          </button>
        </div>
      </div>

      <div className="iso-settings-row">
        <span className="iso-settings-row-label">Izgara Alanı</span>
        <div className="iso-settings-stepper">
          <button
            type="button"
            className="iso-settings-step-btn"
            disabled={gridRadius <= ISO_MIN_GRID_RADIUS}
            onClick={() => onResizeGrid(-1)}
            aria-label="Izgarayı Küçült"
          >
            <Minus size={12} aria-hidden="true" />
          </button>
          <span className="iso-settings-step-val">
            {gridSpan}×{gridSpan}
          </span>
          <button
            type="button"
            className="iso-settings-step-btn"
            disabled={gridRadius >= ISO_MAX_GRID_RADIUS}
            onClick={() => onResizeGrid(1)}
            aria-label="Izgarayı Büyüt"
          >
            <Plus size={12} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
