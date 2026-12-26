import React, { useId, useRef, useState } from 'react';
import { GoogleIcon } from '../../components/primitives';
import type { SidebarVariant } from '../../core/contracts/NavigationContract';
import type {
  ConcreteWorkspaceShellId,
  ThemeContextContract,
} from '../../core/contracts/ThemeContract';
import { useOptionalTheme } from '../../providers/ThemeProvider';
import { StudioColorsAndBordersTab } from './StudioColorsAndBordersTab';
import { StudioEffectsAndExportTab } from './StudioEffectsAndExportTab';
import { StudioPerformanceTab } from './StudioPerformanceTab';
import { StudioShellAndAppearanceTab } from './StudioShellAndAppearanceTab';
import { StudioTypographyAndIconsTab } from './StudioTypographyAndIconsTab';

export type StudioDrawerTabId = 'appearance' | 'colors' | 'typography' | 'performance' | 'effects';

export interface ThemeStudioPanelProps {
  /**
   * Optional controlled ThemeContextContract (e.g. for editing a tenant's theme
   * without mutating the active user's global ThemeProvider). Falls back to useTheme().
   */
  themeOverride?: ThemeContextContract;
  sidebarVariant?: SidebarVariant;
  onSidebarVariantChange?: (variant: SidebarVariant) => void;
  sidebarAccent?: string;
  onSidebarAccentChange?: (accent: string) => void;
  defaultRoleShell?: ConcreteWorkspaceShellId;
  onOpenInstitutionBranding?: () => void;
  /**
   * 'sidebar' (default): Apple HIG 2-column layout used in ThemeStudioDrawer.
   * 'tabs': Horizontal category bar for narrower or nested containers.
   */
  layout?: 'sidebar' | 'tabs';
  initialTab?: StudioDrawerTabId;
  className?: string;
  style?: React.CSSProperties;
}

export const STUDIO_DRAWER_CATEGORIES: Array<{
  id: StudioDrawerTabId;
  label: string;
  googleIcon: string;
  badgeBg: string;
}> = [
  {
    id: 'appearance',
    label: 'Kabuk & Görünüm',
    googleIcon: 'space_dashboard',
    badgeBg: 'linear-gradient(135deg, #3b82f6, #2563eb)',
  },
  {
    id: 'colors',
    label: 'Renkler & Kenarlık',
    googleIcon: 'palette',
    badgeBg: 'linear-gradient(135deg, #ec4899, #db2777)',
  },
  {
    id: 'typography',
    label: 'Yazı Tipi & İkonlar',
    googleIcon: 'text_fields',
    badgeBg: 'linear-gradient(135deg, #f59e0b, #d97706)',
  },
  {
    id: 'performance',
    label: 'Performans',
    googleIcon: 'speed',
    badgeBg: 'linear-gradient(135deg, #6366f1, #4f46e5)',
  },
  {
    id: 'effects',
    label: 'Efektler & Dışa Aktar',
    googleIcon: 'tune',
    badgeBg: 'linear-gradient(135deg, #10b981, #059669)',
  },
];

export const ThemeStudioPanel: React.FC<ThemeStudioPanelProps> = ({
  themeOverride,
  sidebarVariant: propSidebarVariant,
  onSidebarVariantChange,
  defaultRoleShell = 'enterprisegl',
  onOpenInstitutionBranding,
  layout = 'sidebar',
  initialTab = 'appearance',
  className,
  style,
}) => {
  const contextTheme = useOptionalTheme();
  const theme = themeOverride ?? contextTheme;

  const [activeTab, setActiveTab] = useState<StudioDrawerTabId>(initialTab);
  const tabIdPrefix = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (!theme) {
    throw new Error('ThemeStudioPanel requires either a ThemeProvider ancestor or a themeOverride prop.');
  }

  const getTabId = (id: StudioDrawerTabId) => `${tabIdPrefix}-tab-${id}`;
  const getPanelId = (id: StudioDrawerTabId) => `${tabIdPrefix}-panel-${id}`;

  const isHorizontal = layout === 'tabs';

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    const prevKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';
    const nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
    if (e.key === nextKey) {
      nextIdx = (idx + 1) % STUDIO_DRAWER_CATEGORIES.length;
    } else if (e.key === prevKey) {
      nextIdx = (idx - 1 + STUDIO_DRAWER_CATEGORIES.length) % STUDIO_DRAWER_CATEGORIES.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = STUDIO_DRAWER_CATEGORIES.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(STUDIO_DRAWER_CATEGORIES[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const sidebarVariant: SidebarVariant =
    propSidebarVariant ?? theme.preferences.sidebarVariant ?? 'standard';

  const handleVariantChange = (nextVariant: SidebarVariant) => {
    theme.setSidebarVariant?.(nextVariant);
    onSidebarVariantChange?.(nextVariant);
  };

  const tabList = (
    <aside
      data-testid="uxigl-theme-studio-sidebar"
      role="tablist"
      aria-orientation={isHorizontal ? 'horizontal' : 'vertical'}
      aria-label="Tema Stüdyosu Kategorileri"
      style={
        isHorizontal
          ? {
              padding: '10px 12px',
              borderBottom: '1px solid var(--uxu-border-subtle)',
              background: 'var(--uxu-surface-tonal)',
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'nowrap',
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              gap: 6,
            }
          : {
              padding: '14px 12px',
              minWidth: 232,
              boxSizing: 'border-box',
              borderRight: '1px solid var(--uxu-border-subtle)',
              background: 'var(--uxu-surface-tonal)',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              overflowY: 'auto',
            }
      }
    >
      {STUDIO_DRAWER_CATEGORIES.map((cat, idx) => {
        const active = cat.id === activeTab;
        return (
          <button
            key={cat.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            id={getTabId(cat.id)}
            aria-selected={active}
            aria-controls={getPanelId(cat.id)}
            tabIndex={active ? 0 : -1}
            onClick={() => setActiveTab(cat.id)}
            onKeyDown={(e) => handleTabKeyDown(e, idx)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              width: isHorizontal ? 'auto' : '100%',
              minHeight: 40,
              padding: '9px 12px',
              boxSizing: 'border-box',
              borderRadius: 10,
              border: 'none',
              background: active ? 'var(--uxu-primary-container)' : 'transparent',
              color: active ? 'var(--uxu-primary)' : 'var(--uxu-text-primary)',
              fontWeight: active ? 700 : 600,
              fontSize: 12.5,
              lineHeight: 1.3,
              cursor: 'pointer',
              textAlign: 'left',
              flexShrink: 0,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 26,
                height: 26,
                borderRadius: 7,
                background: cat.badgeBg,
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                overflow: 'hidden',
              }}
            >
              <GoogleIcon name={cat.googleIcon} size={14} />
            </span>
            <span style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>{cat.label}</span>
          </button>
        );
      })}
    </aside>
  );

  const tabPanel = (
    <div
      className="uxu-theme-modal__body"
      role="tabpanel"
      id={getPanelId(activeTab)}
      aria-labelledby={getTabId(activeTab)}
      style={{ overflowY: 'auto', padding: '16px 20px' }}
    >
      {activeTab === 'appearance' && (
        <StudioShellAndAppearanceTab
          theme={theme}
          defaultRoleShell={defaultRoleShell}
          sidebarVariant={sidebarVariant}
          onVariantChange={handleVariantChange}
        />
      )}
      {activeTab === 'colors' && (
        <StudioColorsAndBordersTab
          theme={theme}
          onOpenInstitutionBranding={onOpenInstitutionBranding}
        />
      )}
      {activeTab === 'typography' && <StudioTypographyAndIconsTab theme={theme} />}
      {activeTab === 'performance' && <StudioPerformanceTab theme={theme} />}
      {activeTab === 'effects' && <StudioEffectsAndExportTab theme={theme} />}
    </div>
  );

  return (
    <div
      className={className}
      style={{
        display: isHorizontal ? 'flex' : 'grid',
        flexDirection: isHorizontal ? 'column' : undefined,
        gridTemplateColumns: isHorizontal ? undefined : 'minmax(232px, 244px) minmax(0, 1fr)',
        flex: 1,
        minWidth: 0,
        minHeight: 0,
        overflow: 'hidden',
        ...style,
      }}
    >
      {tabList}
      {tabPanel}
    </div>
  );
};
