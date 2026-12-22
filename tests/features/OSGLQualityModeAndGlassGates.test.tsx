// @vitest-environment jsdom
import React, { useState } from 'react';
import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

vi.hoisted(() => {
  (globalThis as unknown as { __UXIGL_VERSION__: string }).__UXIGL_VERSION__ = '3.6.5';
});

import {
  ThemeProvider,
  ToastProvider,
  useTheme,
  LiquidGlassProvider,
  useLiquidGlassActive,
  OSWorkspaceShell,
  Modal,
  Drawer,
  GlassTabs,
  GlassLens,
  GlassBadge,
  GlassCheckbox,
  GlassSwitch,
  GlassSlider,
  GlassCounter,
  GlassSlideToConfirm,
  GlassButton,
  GlassCard,
  GlassSelect,
  GlassActionButton,
  GlassExpandButton,
  buildInheritedSheetGLTheme,
  DEFAULT_THEME_PREFERENCES,
  OS_THEME_STUDIO_APP_ID,
  type OSWorkspaceApp,
  type ThemePreferences,
} from '../../src';
import * as LiquidGlassContext from '../../src/providers/LiquidGlassContext';

const APPS: OSWorkspaceApp[] = [
  {
    id: 'finance',
    label: 'Finans',
    shortLabel: 'Finans',
    googleIcon: 'payments',
    category: 'Genel',
    gradient: 'linear-gradient(135deg, #2563eb, #06b6d4)',
    element: <div data-testid="finance-body">Finans İçeriği</div>,
  },
];

function SiblingPortalProbe({ open }: { open: boolean }) {
  const { preferences } = useTheme();
  const glassActive = useLiquidGlassActive();
  const state = `${String(preferences.webglEnabled)}|${String(glassActive)}`;
  return (
    <>
      <div data-testid="sibling-root-probe">{state}</div>
      <Modal open={open} onClose={() => {}} title="Kardeş Modal">
        <span data-testid="sibling-modal-probe">{state}</span>
      </Modal>
      <Drawer open={open} onClose={() => {}} title="Kardeş Drawer">
        <span data-testid="sibling-drawer-probe">{state}</span>
      </Drawer>
    </>
  );
}

function OSGLSyncHarness({ initialWebgl = false, scopeKey = 'sync-test' }: { initialWebgl?: boolean; scopeKey?: string }) {
  const [openReq, setOpenReq] = useState<{ appId: string; nonce: number } | null>(null);

  function ExternalControls() {
    const theme = useTheme();
    return (
      <div>
        <button
          type="button"
          data-testid="open-os-theme-studio"
          onClick={() => setOpenReq((p) => ({ appId: OS_THEME_STUDIO_APP_ID, nonce: (p?.nonce ?? 0) + 1 }))}
        >
          Open OS Studio
        </button>
        <button type="button" data-testid="external-enable-webgl" onClick={() => theme.setWebglEnabled(true)}>
          External Enable
        </button>
        <button type="button" data-testid="external-disable-webgl" onClick={() => theme.setWebglEnabled(false)}>
          External Disable
        </button>
      </div>
    );
  }

  return (
    <ThemeProvider initialPreferences={{ webglEnabled: initialWebgl }} initialUserScopeKey={scopeKey}>
      <ToastProvider>
        <ExternalControls />
        <OSWorkspaceShell
          apps={APPS}
          storageScopeKey={scopeKey}
          includeDefaultWidgets={false}
          externalOpenRequest={openReq}
        />
        <SiblingPortalProbe open />
      </ToastProvider>
    </ThemeProvider>
  );
}

describe('OSWorkspaceShell <-> ThemeProvider quality mode sync', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-webgl');
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('initializes qualityMode from ThemeProvider.preferences.webglEnabled without overwriting root preference', () => {
    window.localStorage.setItem('uxu.macosgl.state.v1:init-perf', JSON.stringify({ qualityMode: 'quality' }));
    render(<OSGLSyncHarness initialWebgl={false} scopeKey="init-perf" />);
    expect(screen.getByTestId('sibling-root-probe')).toHaveTextContent('false|false');
    expect(document.documentElement.getAttribute('data-webgl')).toBe('false');

    cleanup();
    window.localStorage.setItem('uxu.macosgl.state.v1:init-qual', JSON.stringify({ qualityMode: 'performance' }));
    render(<OSGLSyncHarness initialWebgl={true} scopeKey="init-qual" />);
    expect(screen.getByTestId('sibling-root-probe')).toHaveTextContent('true|false');
    expect(document.documentElement.getAttribute('data-webgl')).toBe('true');
  });

  it('syncs live preview, discard, unmount rollback, save, reset, and external updates across sibling Modal & Drawer', async () => {
    const user = userEvent.setup();
    render(<OSGLSyncHarness initialWebgl={false} scopeKey="lifecycle-sync" />);

    expect(screen.getByTestId('sibling-modal-probe')).toHaveTextContent('false|false');
    expect(screen.getByTestId('sibling-drawer-probe')).toHaveTextContent('false|false');

    await user.click(screen.getByTestId('open-os-theme-studio'));
    await user.click(screen.getByTestId('os-theme-tab-performance'));

    // 1. Live preview propagates to sibling Modal & Drawer without persisting yet
    await user.click(screen.getByText('Kalite Modu'));
    expect(screen.getByTestId('sibling-modal-probe')).toHaveTextContent('true|false');
    expect(screen.getByTestId('sibling-drawer-probe')).toHaveTextContent('true|false');
    expect(document.documentElement.getAttribute('data-webgl')).toBe('true');
    const beforeSave = JSON.parse(window.localStorage.getItem('uxu.theme.preferences.lifecycle-sync') ?? '{}');
    expect(beforeSave.webglEnabled).not.toBe(true);

    // 2. Discard reverts both OSGL & ThemeProvider
    await user.click(screen.getByTestId('os-theme-discard-changes'));
    expect(screen.getByTestId('sibling-modal-probe')).toHaveTextContent('false|false');
    expect(document.documentElement.getAttribute('data-webgl')).toBe('false');

    // 3. Closing window without saving triggers automatic unmount rollback
    await user.click(screen.getByText('Kalite Modu'));
    expect(screen.getByTestId('sibling-modal-probe')).toHaveTextContent('true|false');
    const studioWin = document.querySelector(`[data-osgl-window-app="${OS_THEME_STUDIO_APP_ID}"]`) as HTMLElement;
    await user.click(studioWin.querySelector('button[aria-label="Pencereyi kapat"]') as HTMLButtonElement);
    await waitFor(() => {
      expect(document.querySelector(`[data-osgl-window-app="${OS_THEME_STUDIO_APP_ID}"]`)).toBeNull();
      expect(screen.getByTestId('sibling-modal-probe')).toHaveTextContent('false|false');
    });
    expect(document.documentElement.getAttribute('data-webgl')).toBe('false');

    // 4. Save persists to localStorage and survives closing window
    await user.click(screen.getByTestId('open-os-theme-studio'));
    await user.click(screen.getByTestId('os-theme-tab-performance'));
    await user.click(screen.getByText('Kalite Modu'));
    await user.click(screen.getByTestId('os-theme-save-changes'));
    const afterSave = JSON.parse(window.localStorage.getItem('uxu.theme.preferences.lifecycle-sync') ?? '{}');
    expect(afterSave.webglEnabled).toBe(true);

    const studioWin2 = document.querySelector(`[data-osgl-window-app="${OS_THEME_STUDIO_APP_ID}"]`) as HTMLElement;
    await user.click(studioWin2.querySelector('button[aria-label="Pencereyi kapat"]') as HTMLButtonElement);
    await waitFor(() => {
      expect(document.querySelector(`[data-osgl-window-app="${OS_THEME_STUDIO_APP_ID}"]`)).toBeNull();
    });
    expect(screen.getByTestId('sibling-modal-probe')).toHaveTextContent('true|false');

    // 5. External ThemeProvider updates stay synced
    await user.click(screen.getByTestId('external-disable-webgl'));
    expect(screen.getByTestId('sibling-modal-probe')).toHaveTextContent('false|false');
    await user.click(screen.getByTestId('external-enable-webgl'));
    expect(screen.getByTestId('sibling-modal-probe')).toHaveTextContent('true|false');

    // 6. Factory reset returns both OSGL & ThemeProvider to Performance Mode
    await user.click(screen.getByTestId('open-os-theme-studio'));
    await user.click(screen.getByTestId('os-theme-reset-tab-defaults'));
    await user.click(screen.getByTestId('os-theme-reset-confirm'));
    expect(screen.getByTestId('sibling-modal-probe')).toHaveTextContent('false|false');
  });
});

describe('Glass* Performance Mode zero-canvas gate & Quality Mode activation', () => {
  beforeEach(() => {
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    }
    if (typeof globalThis.IntersectionObserver === 'undefined') {
      globalThis.IntersectionObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
        takeRecords() {
          return [];
        }
        readonly root = null;
        readonly rootMargin = '';
        readonly thresholds = [];
      };
    }
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders ZERO <canvas> elements and accessible CSS fallbacks across all Glass* controls when active={false}', () => {
    const getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext');
    const onCheck = vi.fn();
    const onSwitch = vi.fn();

    const { container } = render(
      <LiquidGlassProvider active={false}>
        <GlassTabs
          aria-label="Görünüm"
          value="a"
          onValueChange={() => {}}
          options={[
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
          ]}
        />
        <div data-glass-host="">
          <GlassLens value="a" />
        </div>
        <GlassBadge>Yeni</GlassBadge>
        <GlassCheckbox checked={true} onChange={onCheck} aria-label="Onayla" />
        <GlassSwitch checked={true} onChange={onSwitch} aria-label="Bildirim" />
        <GlassSlider value={40} onChange={() => {}} aria-label="Düzey" />
        <GlassCounter value={42} />
        <GlassSlideToConfirm onConfirm={() => {}}>Kaydır</GlassSlideToConfirm>
        <GlassButton>Kaydet</GlassButton>
        <GlassCard>Kart İçeriği</GlassCard>
        <GlassSelect label="Rol" value="admin" options={[{ value: 'admin', label: 'Yönetici' }]} />
        <GlassActionButton onAction={() => {}}>Gönder</GlassActionButton>
        <GlassExpandButton label="Geri" />
      </LiquidGlassProvider>
    );

    expect(container.querySelectorAll('canvas')).toHaveLength(0);
    expect(getContextSpy).not.toHaveBeenCalledWith('webgl2', expect.anything());
    expect(container.querySelectorAll('[data-glass-fallback]').length).toBeGreaterThanOrEqual(4);

    fireEvent.click(screen.getByRole('checkbox', { name: 'Onayla' }));
    expect(onCheck).toHaveBeenCalledWith(false);
    fireEvent.click(screen.getByRole('switch', { name: 'Bildirim' }));
    expect(onSwitch).toHaveBeenCalledWith(false);
    expect(screen.getByRole('slider', { name: 'Düzey' })).toBeInTheDocument();
  });

  it('mounts glass canvases when active={true} and keeps GlassCounter canvas-free', () => {
    vi.spyOn(LiquidGlassContext, 'useLiquidGlassActive').mockReturnValue(true);

    const { container } = render(
      <>
        <GlassTabs aria-label="Görünüm" value="a" onValueChange={() => {}} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />
        <GlassBadge>Yeni</GlassBadge>
        <GlassCheckbox checked={true} onChange={() => {}} aria-label="Onayla" />
        <GlassSwitch checked={true} onChange={() => {}} aria-label="Bildirim" />
        <GlassSlider value={40} onChange={() => {}} aria-label="Düzey" />
        <GlassSlideToConfirm onConfirm={() => {}}>Kaydır</GlassSlideToConfirm>
        <GlassButton>Kaydet</GlassButton>
      </>
    );
    expect(container.querySelectorAll('canvas').length).toBeGreaterThanOrEqual(7);

    cleanup();
    const { container: counterOnly } = render(<GlassCounter value={99} />);
    expect(counterOnly.querySelectorAll('canvas')).toHaveLength(0);
  });
});

describe('buildInheritedSheetGLTheme Quality Mode bridge', () => {
  it('emits buttonAppearance="default" in Performance Mode and when reducedMotion is enabled', () => {
    const perfTheme = buildInheritedSheetGLTheme({ ...DEFAULT_THEME_PREFERENCES, webglEnabled: false, reducedMotion: false }, 'light', 'apple');
    expect(perfTheme.dom.glassActive).toBe(false);
    expect(perfTheme.dom.buttonAppearance).toBe('default');
    expect(perfTheme.dom.buttonGlassShadow).toBe('none');

    const reducedTheme = buildInheritedSheetGLTheme({ ...DEFAULT_THEME_PREFERENCES, webglEnabled: true, reducedMotion: true }, 'dark', 'apple');
    expect(reducedTheme.dom.glassActive).toBe(false);
    expect(reducedTheme.dom.buttonAppearance).toBe('default');
    expect(reducedTheme.dom.buttonGlassShadow).toBe('none');
  });

  it('emits buttonAppearance="glass" and translucent glass surface tokens in Quality Mode across light/dark and apple/google variants', () => {
    const qualityPrefs: ThemePreferences = { ...DEFAULT_THEME_PREFERENCES, webglEnabled: true, reducedMotion: false };
    const appleLight = buildInheritedSheetGLTheme(qualityPrefs, 'light', 'apple');
    expect(appleLight.dom.glassActive).toBe(true);
    expect(appleLight.dom.buttonAppearance).toBe('glass');
    expect(appleLight.dom.buttonGlassBg).toContain('rgba(255, 255, 255');
    expect(appleLight.dom.buttonGlassBorder).toContain('rgba(');
    expect(appleLight.dom.buttonGlassHoverBg).toContain('rgba(');
    expect(appleLight.dom.buttonGlassShadow).not.toBe('none');

    const googleDark = buildInheritedSheetGLTheme(qualityPrefs, 'dark', 'google');
    expect(googleDark.dom.glassActive).toBe(true);
    expect(googleDark.dom.buttonAppearance).toBe('glass');
    expect(googleDark.dom.buttonGlassBg).toContain('rgba(255, 255, 255');
    expect(googleDark.dom.buttonGlassShadow).toContain('inset');
  });
});
