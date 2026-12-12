import type React from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import { Button, GoogleIcon } from '../../components/primitives';
import { Modal } from '../../components/composites/Modal/Modal';
import { clearUxiGLOSGLStorage } from './clearUxiGLOSGLStorage';
import { AppearanceTab, WallpaperTab } from './theme-studio/AppearanceAndWallpaperTabs';
import { DesktopDockTab, IconsTab } from './theme-studio/DesktopAndIconsTabs';
import { WindowBehaviorsTab } from './theme-studio/WindowBehaviorsTab';
import {
  OS_THEME_CATEGORIES,
  type OSThemeCategory,
  type OSThemeStudioProps,
} from './theme-studio/themeStudioTypes';
import {
  PerformanceResetTab,
  TypographyTab,
} from './theme-studio/TypographyAndPerformanceTabs';
import { useThemeStudioDraft } from './theme-studio/useThemeStudioDraft';

export type { OSThemeStudioProps };

/**
 * Apple HIG Sistem Ayarları düzeninde (sol kategori menüsü + sağ içerik sahnesi)
 * OS Tema Stüdyosu pencere içeriği.
 */
const THEME_STUDIO_TAB_KEY = 'uxu.osgl.themestudio.tab.v1';
const THEME_STUDIO_SCROLL_KEY = 'uxu.osgl.themestudio.scroll.v1';

function loadSavedCategory(): OSThemeCategory {
  if (typeof window === 'undefined' || !window.localStorage) return 'appearance';
  try {
    const saved = window.localStorage.getItem(THEME_STUDIO_TAB_KEY) as OSThemeCategory | null;
    if (saved && OS_THEME_CATEGORIES.some((c) => c.id === saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return 'appearance';
}

export function OSThemeStudioPanel(props: OSThemeStudioProps) {
  const [activeCategory, setActiveCategory] = useState<OSThemeCategory>(loadSavedCategory);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(THEME_STUDIO_TAB_KEY, activeCategory);
    } catch {
      // ignore storage errors
    }
  }, [activeCategory]);

  useEffect(() => {
    const el = contentScrollRef.current;
    if (!el || typeof window === 'undefined' || !window.localStorage) return;
    try {
      const raw = window.localStorage.getItem(THEME_STUDIO_SCROLL_KEY);
      const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
      const savedTop = map[activeCategory];
      if (typeof savedTop === 'number' && savedTop >= 0) {
        el.scrollTop = savedTop;
        window.requestAnimationFrame(() => {
          if (contentScrollRef.current) contentScrollRef.current.scrollTop = savedTop;
        });
      } else {
        el.scrollTop = 0;
      }
    } catch {
      // ignore storage errors
    }
  }, [activeCategory]);

  useEffect(() => {
    const handleConfirmResetAll = () => {
    setResetConfirmOpen(false);
    resetTabToDefaults(activeCategory);
    props.theme.resetPreferences();
    props.onResetIcons?.();
    props.onResetWidgets?.();
    clearUxiGLOSGLStorage();
    if (
      typeof window !== 'undefined' &&
      typeof window.location?.reload === 'function' &&
      typeof navigator !== 'undefined' &&
      !navigator.userAgent.includes('jsdom')
    ) {
      window.location.reload();
    }
  };

  return () => {
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const handleContentScroll = () => {
    const el = contentScrollRef.current;
    if (!el || typeof window === 'undefined' || !window.localStorage) return;
    const top = el.scrollTop;
    const cat = activeCategory;
    if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(THEME_STUDIO_SCROLL_KEY);
        const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
        map[cat] = top;
        window.localStorage.setItem(THEME_STUDIO_SCROLL_KEY, JSON.stringify(map));
      } catch {
        // ignore storage errors
      }
    }, 90);
  };
  const {
    draftProps,
    isDirty,
    savedNotice,
    saveChanges,
    discardChanges,
    resetTabToDefaults,
  } = useThemeStudioDraft(props);
  const tabIdPrefix = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const currentMeta =
    OS_THEME_CATEGORIES.find((c) => c.id === activeCategory) ?? OS_THEME_CATEGORIES[0];

  const getTabId = (id: OSThemeCategory) => `${tabIdPrefix}-tab-${id}`;
  const getPanelId = (id: OSThemeCategory) => `${tabIdPrefix}-panel-${id}`;

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % OS_THEME_CATEGORIES.length;
    } else if (e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + OS_THEME_CATEGORIES.length) % OS_THEME_CATEGORIES.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = OS_THEME_CATEGORIES.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setActiveCategory(OS_THEME_CATEGORIES[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const handleConfirmResetAll = () => {
    setResetConfirmOpen(false);
    resetTabToDefaults(activeCategory);
    props.theme.resetPreferences();
    props.onResetIcons?.();
    props.onResetWidgets?.();
    clearUxiGLOSGLStorage();
    if (
      typeof window !== 'undefined' &&
      typeof window.location?.reload === 'function' &&
      typeof navigator !== 'undefined' &&
      !navigator.userAgent.includes('jsdom')
    ) {
      window.location.reload();
    }
  };

  return (
    <div
      data-testid="os-theme-studio-panel"
      className="osgl-theme-studio"
      style={{
        display: 'grid',
        gridTemplateColumns: '204px minmax(0, 1fr)',
        alignItems: 'stretch',
        flex: 1,
        minHeight: 'calc(100% + 24px)',
        margin: -12,
        overflow: 'hidden',
      }}
    >
      {/* SOL KATEGORİ MENÜSÜ */}
      <aside
        className="osgl-theme-studio-aside macosgl-scroll"
        role="tablist"
        aria-orientation="vertical"
        aria-label="OS Tema Stüdyosu Kategorileri"
        style={{
          padding: '12px 10px',
          borderRight: '1px solid var(--uxu-border-subtle)',
          background: 'var(--uxu-surface-tonal)',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}
      >
        {OS_THEME_CATEGORIES.map((cat, idx) => {
          const active = cat.id === activeCategory;
          const handleConfirmResetAll = () => {
    setResetConfirmOpen(false);
    resetTabToDefaults(activeCategory);
    props.theme.resetPreferences();
    props.onResetIcons?.();
    props.onResetWidgets?.();
    clearUxiGLOSGLStorage();
    if (
      typeof window !== 'undefined' &&
      typeof window.location?.reload === 'function' &&
      typeof navigator !== 'undefined' &&
      !navigator.userAgent.includes('jsdom')
    ) {
      window.location.reload();
    }
  };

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
              data-testid={`os-theme-tab-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                padding: '8px 10px',
                borderRadius: 10,
                border: 'none',
                background: active ? 'var(--uxu-primary-container)' : 'transparent',
                color: active ? 'var(--uxu-primary)' : 'var(--uxu-text-primary)',
                fontWeight: active ? 700 : 600,
                fontSize: 13,
                cursor: 'pointer',
                textAlign: 'left',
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
                }}
              >
                <GoogleIcon name={cat.googleIcon} size={15} />
              </span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {cat.label}
              </span>
            </button>
          );
        })}
      </aside>

      {/* SAĞ AYAR SAHNESİ */}
      <section
        className="osgl-theme-studio-main"
        role="tabpanel"
        id={getPanelId(activeCategory)}
        aria-labelledby={getTabId(activeCategory)}
        style={{ display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0, overflow: 'hidden' }}
      >
        <div
          ref={contentScrollRef}
          onScroll={handleContentScroll}
          className="macosgl-scroll"
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--uxu-text-primary)',
              }}
            >
              {currentMeta.label}
            </h3>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: 12.5,
                color: 'var(--uxu-text-muted)',
                lineHeight: 1.45,
              }}
            >
              {currentMeta.subtitle}
            </p>
          </div>

          {activeCategory === 'appearance' && <AppearanceTab {...draftProps} />}
          {activeCategory === 'wallpaper' && <WallpaperTab {...draftProps} />}
          {activeCategory === 'desktop' && <DesktopDockTab {...draftProps} />}
          {activeCategory === 'windows' && <WindowBehaviorsTab {...draftProps} />}
          {activeCategory === 'icons' && <IconsTab {...draftProps} />}
          {activeCategory === 'typography' && <TypographyTab {...draftProps} />}
          {activeCategory === 'performance' && (
            <PerformanceResetTab
              {...draftProps}
              onRequestFactoryReset={() => setResetConfirmOpen(true)}
            />
          )}
        </div>

        {/* SABİT ALT FOOTER: VARSAYILANLARA DÖN & DEĞİŞİKLİKLERİ KAYDET */}
        <footer
          data-testid="os-theme-studio-footer"
          style={{
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            padding: '12px 22px',
            borderTop: '1px solid var(--uxu-border-subtle)',
            background: 'var(--uxu-surface-elevated)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Button
              size="sm"
              variant="outlined"
              data-testid="os-theme-reset-tab-defaults"
              onClick={() => setResetConfirmOpen(true)}
            >
              Varsayılanlara Dön
            </Button>
            {savedNotice && !isDirty && (
              <span
                data-testid="os-theme-saved-notice"
                style={{ fontSize: 12, fontWeight: 600, color: 'var(--uxu-success, #10b981)' }}
              >
                Değişiklikler uygulandı
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto' }}>
            {isDirty && (
              <Button
                size="sm"
                variant="ghost"
                data-testid="os-theme-discard-changes"
                onClick={discardChanges}
              >
                Vazgeç
              </Button>
            )}
            <Button
              size="sm"
              variant="filled"
              disabled={!isDirty}
              data-testid="os-theme-save-changes"
              onClick={saveChanges}
            >
              Değişiklikleri Kaydet
            </Button>
          </div>
        </footer>
      </section>

      <Modal
        open={resetConfirmOpen}
        onClose={() => setResetConfirmOpen(false)}
        variant="confirm"
        tone="danger"
        size="sm"
        closeOnBackdrop
        closeOnEscape
        title="Varsayılanlara Dön"
        subtitle="Tüm uxiGL ve OSGL yerel ayarları sıfırlanacak."
        footer={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8 }}>
            <Button
              size="sm"
              variant="ghost"
              data-testid="os-theme-reset-cancel"
              onClick={() => setResetConfirmOpen(false)}
            >
              Vazgeç
            </Button>
            <Button
              size="sm"
              variant="filled"
              tone="danger"
              data-testid="os-theme-reset-confirm"
              onClick={handleConfirmResetAll}
            >
              Tümünü Sıfırla
            </Button>
          </div>
        }
      >
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--uxu-text-secondary)' }}>
          Tema tercihleri, masaüstü düzeni, klasörler, dock, pencere konumları ve widget verileri dahil
          olmak üzere tüm <strong>uxiGL</strong> ve <strong>OSGL</strong> localStorage durumu
          temizlenecek. Devam etmek istiyor musunuz?
        </p>
      </Modal>
    </div>
  );
}
