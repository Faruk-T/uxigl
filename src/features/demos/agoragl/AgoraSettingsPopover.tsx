import React, { useEffect, useRef, useState } from 'react';
import { Moon, Settings, Sun } from 'lucide-react';
import { QualityModeToggle } from '../../../components/composites';
import type { AgoraAccentId } from './AgoraTopbar';

const ACCENT_SWATCHES: readonly { id: AgoraAccentId; label: string; color: string }[] = [
  { id: 'violet', label: 'Purple accent', color: '#8b5cf6' },
  { id: 'blue', label: 'Blue accent', color: '#3b82f6' },
  { id: 'emerald', label: 'Emerald accent', color: '#10b981' },
  { id: 'rose', label: 'Rose accent', color: '#f43f5e' },
];

export interface AgoraSettingsPopoverProps {
  accent: AgoraAccentId;
  isDark: boolean;
  showAurora: boolean;
  onAccentChange: (accent: AgoraAccentId) => void;
  onToggleTheme: () => void;
  onToggleAurora: () => void;
}

export const AgoraSettingsPopover: React.FC<AgoraSettingsPopoverProps> = ({
  accent,
  isDark,
  showAurora,
  onAccentChange,
  onToggleTheme,
  onToggleAurora,
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="ag-settings-wrap">
      <button
        type="button"
        className="ag-icon-btn"
        aria-label="Theme settings"
        title="Theme settings"
        aria-expanded={open}
        aria-haspopup="dialog"
        data-testid="agentman-settings-btn"
        onClick={() => setOpen((v) => !v)}
      >
        <Settings size={15} aria-hidden="true" />
      </button>

      {open && (
        <div
          className="ag-settings-popover"
          role="dialog"
          aria-label="Theme settings"
          data-testid="agentman-settings-popover"
        >
          <div className="ag-settings-head">Theme Settings</div>

          <div className="ag-settings-row">
            <span>Appearance</span>
            <button
              type="button"
              className="ag-settings-pill-btn"
              onClick={onToggleTheme}
            >
              {isDark ? <Sun size={13} aria-hidden="true" /> : <Moon size={13} aria-hidden="true" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
          </div>

          <div className="ag-settings-row">
            <span>Render Mode</span>
            <QualityModeToggle
              locale="en"
              className="ag-quality-btn"
              data-testid="agoragl-quality-toggle"
            />
          </div>

          <div className="ag-settings-row">
            <span>Accent</span>
            <div
              className="ag-settings-swatches"
              role="radiogroup"
              aria-label="Accent color"
            >
              {ACCENT_SWATCHES.map((swatch) => {
                const isActive = accent === swatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    aria-label={swatch.label}
                    title={swatch.label}
                    data-testid={`agentman-accent-${swatch.id}`}
                    className={`ag-accent-swatch${isActive ? ' is-active' : ''}`}
                    style={{ backgroundColor: swatch.color }}
                    onClick={() => onAccentChange(swatch.id)}
                  />
                );
              })}
            </div>
          </div>

          <div className="ag-settings-row">
            <span>Background Aurora</span>
            <button
              type="button"
              role="switch"
              aria-checked={showAurora}
              aria-label="Background Aurora"
              data-testid="agentman-aurora-toggle"
              className={`ag-switch${showAurora ? ' is-on' : ''}`}
              style={{ border: 0, cursor: 'pointer' }}
              onClick={onToggleAurora}
            >
              <span className="ag-switch-thumb" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
