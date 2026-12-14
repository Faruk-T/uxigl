import React from 'react';
import { GripHorizontal, Palette, RotateCcw, X } from 'lucide-react';
import { Badge } from '../../components/primitives';
import type { SidebarVariant } from '../../core/contracts/NavigationContract';
import type { ConcreteWorkspaceShellId } from '../../core/contracts/ThemeContract';
import { ThemeStudioPanel } from './ThemeStudioPanel';
import { useFloatingStudioWindow } from './useFloatingStudioWindow';

export interface ThemeStudioDrawerProps {
  open: boolean;
  onClose: () => void;
  sidebarVariant?: SidebarVariant;
  onSidebarVariantChange?: (variant: SidebarVariant) => void;
  sidebarAccent?: string;
  onSidebarAccentChange?: (accent: string) => void;
  activeUserLabel?: string;
  defaultRoleShell?: ConcreteWorkspaceShellId;
  onOpenInstitutionBranding?: () => void;
}

export const ThemeStudioDrawer: React.FC<ThemeStudioDrawerProps> = ({
  open,
  onClose,
  sidebarVariant,
  onSidebarVariantChange,
  sidebarAccent,
  onSidebarAccentChange,
  activeUserLabel,
  defaultRoleShell = 'enterprisegl',
  onOpenInstitutionBranding,
}) => {
  const win = useFloatingStudioWindow(open, onClose);

  if (!open) return null;

  return (
    <div className="uxu-theme-studio-backdrop" onClick={onClose} role="presentation">
      <div
        className="uxu-theme-modal"
        style={{
          width: win.size.width,
          height: win.size.height,
          ...(win.position
            ? { left: win.position.x, top: win.position.y, right: 'auto', bottom: 'auto' }
            : {}),
        }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="uxiGL Tema & Görünüm Stüdyosu"
      >
        <div
          className="uxu-theme-modal__header"
          onPointerDown={win.handleHeaderPointerDown}
          onPointerMove={win.handleHeaderPointerMove}
          onPointerUp={win.handleHeaderPointerUp}
          onPointerCancel={win.handleHeaderPointerUp}
          title="Sürüklemek için basılı tutup kaydırın"
        >
          <div className="uxu-theme-modal__title-group">
            <div
              style={{
                width: 32, height: 32, borderRadius: 'var(--uxu-radius-sm, 8px)',
                background: 'var(--uxu-primary-container)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}
            >
              <Palette size={17} className="uxu-text-primary" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <h3 style={{ margin: 0, fontSize: '0.94rem', fontWeight: 700 }}>uxiGL Tema Stüdyosu</h3>
                {activeUserLabel && (
                  <Badge tone="success" variant="tonal" size="xs">{activeUserLabel}</Badge>
                )}
              </div>
              <span
                style={{
                  fontSize: '0.72rem', color: 'var(--uxu-text-secondary)',
                  marginTop: 2, display: 'flex', alignItems: 'center', gap: 4,
                }}
              >
                <GripHorizontal size={13} style={{ opacity: 0.7 }} />
                Apple HIG 2 Sütunlu Sistem Ayarları • Başlıktan sürükleyin
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              className="uxu-modal__action-btn"
              onClick={win.handleResetPosition}
              title="Konum ve Boyutu Sıfırla"
              aria-label="Konum ve Boyutu Sıfırla"
            >
              <RotateCcw size={13} />
            </button>
            <button
              type="button"
              className="uxu-modal__close"
              onClick={onClose}
              aria-label="Paneli kapat (Esc)"
              title="Kapat (Esc)"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <ThemeStudioPanel
          sidebarVariant={sidebarVariant}
          onSidebarVariantChange={onSidebarVariantChange}
          sidebarAccent={sidebarAccent}
          onSidebarAccentChange={onSidebarAccentChange}
          defaultRoleShell={defaultRoleShell}
          onOpenInstitutionBranding={onOpenInstitutionBranding}
        />

        <div
          className="uxu-theme-modal__resizer"
          onPointerDown={win.handleResizePointerDown}
          onPointerMove={win.handleResizePointerMove}
          onPointerUp={win.handleResizePointerUp}
          onPointerCancel={win.handleResizePointerUp}
          title="Boyutlandırmak için sürükleyin"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M9 1L1 9M9 5L5 9M9 9L9 9.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
};
