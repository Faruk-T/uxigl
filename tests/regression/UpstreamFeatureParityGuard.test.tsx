// @vitest-environment jsdom
import React, { useState } from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, within, act } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { OSWorkspaceShell } from '../../src/features/osgl/OSWorkspaceShell';
import { buildScopedOSGLKey, type OSWorkspaceApp } from '../../src/features/osgl/types';
import { CommandPalette } from '../../src/components/composites/CommandPalette/CommandPalette';

const SAMPLE_APPS: OSWorkspaceApp[] = [
  {
    id: 'accounting',
    label: 'Muhasebe',
    shortLabel: 'Muhasebe',
    googleIcon: 'account_balance_wallet',
    category: 'Finans',
    gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
    defaultSize: { width: 840, height: 560 },
    defaultMaximized: false,
  },
  {
    id: 'students',
    label: 'Öğrenciler',
    shortLabel: 'Öğrenci',
    googleIcon: 'school',
    category: 'Akademik',
    gradient: 'linear-gradient(135deg, #10b981, #047857)',
    defaultSize: { width: 820, height: 540 },
    defaultMaximized: false,
  },
];

function renderWorkspace(scopeKey = 'parity-guard') {
  return render(
    <ThemeProvider>
      <ToastProvider>
        <OSWorkspaceShell
          apps={SAMPLE_APPS}
          dockAppIds={['accounting', 'students']}
          storageScopeKey={scopeKey}
          renderWindowContent={(appId) => <div data-testid={`app-body-${appId}`}>{appId}</div>}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}

describe('Zero-Override Upstream Feature Parity Guard (v3.0.9 + upstream/main)', () => {
  beforeEach(() => {
    localStorage.clear();
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1440 });
    Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: 900 });
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.useRealTimers();
  });

  it('preserves iconGlyphScale ("İkon Görsel Büyüklüğü") slider in IconsTab and propagates scale to desktop, Dock, and persisted state', () => {
    renderWorkspace('glyph-guard');

    fireEvent.click(screen.getByTestId('osgl-open-theme-studio-btn'));
    const studio = screen.getByTestId('os-theme-studio-panel');
    fireEvent.click(within(studio).getByTestId('os-theme-tab-icons'));

    expect(within(studio).getByText(/Simge Büyüklüğü/i)).toBeInTheDocument();
    expect(within(studio).getByText(/İkon Görsel Büyüklüğü \(%56\)/i)).toBeInTheDocument();
    expect(within(studio).getByText(/Simge Yazı Boyutu Ölçeği/i)).toBeInTheDocument();

    const sliders = within(studio).getAllByRole('slider');
    // Order in IconsTab: [0] Simge Büyüklüğü, [1] İkon Görsel Büyüklüğü, [2] Simge Yazı Boyutu Ölçeği
    expect(sliders.length).toBeGreaterThanOrEqual(3);
    fireEvent.change(sliders[1], { target: { value: '74' } });

    expect(within(studio).getByText(/İkon Görsel Büyüklüğü \(%74\)/i)).toBeInTheDocument();

    const dockGlyph = document.querySelector('.osgl-dock-app-glyph') as HTMLElement | null;
    expect(dockGlyph).not.toBeNull();
    // 46px dock box * 0.74 = 34px
    expect(dockGlyph?.style.width).toBe(`${Math.round(46 * 0.74)}px`);

    const persistedRaw = localStorage.getItem(buildScopedOSGLKey('glyph-guard'));
    expect(persistedRaw).not.toBeNull();
    const persisted = JSON.parse(persistedRaw!);
    expect(persisted.iconGlyphScale).toBe(74);
  });

  it('minimizes active window with GPU animation on Escape instead of closing it, and ignores Escape when context menu is open', () => {
    vi.useFakeTimers();
    renderWorkspace('escape-guard');

    // Open accounting window
    const desktopTile = document.querySelector('[data-osgl-app-icon="accounting"]') as HTMLElement;
    fireEvent.click(desktopTile);

    let winEl = document.querySelector('[data-osgl-window-app="accounting"]') as HTMLElement | null;
    expect(winEl).not.toBeNull();

    // Open desktop right-click menu; pressing Escape must dismiss menu FIRST without minimizing window
    const shell = screen.getByTestId('osgl-workspace-shell');
    fireEvent.contextMenu(shell, { clientX: 500, clientY: 360 });
    expect(screen.getByText(/Klasör Oluştur/i)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByText(/Klasör Oluştur/i)).toBeNull();
    winEl = document.querySelector('[data-osgl-window-app="accounting"]') as HTMLElement | null;
    expect(winEl).not.toBeNull();
    expect(winEl?.className).not.toContain('macosgl-win-anim-minimize');

    // Pressing Escape now triggers GPU minimize animation (160ms) and hides window without deleting it
    fireEvent.keyDown(window, { key: 'Escape' });
    winEl = document.querySelector('[data-osgl-window-app="accounting"]') as HTMLElement | null;
    expect(winEl?.className).toContain('macosgl-win-anim-minimize');

    act(() => {
      vi.advanceTimersByTime(180);
    });
    expect(document.querySelector('[data-osgl-window-app="accounting"]')).toBeNull();

    // Clicking Dock icon un-minimizes the existing window immediately
    const dockButtons = within(
      document.querySelector('[data-macos-dock="true"]') as HTMLElement
    ).getAllByRole('button', { name: 'Muhasebe' });
    fireEvent.click(dockButtons[0]);
    expect(document.querySelector('[data-osgl-window-app="accounting"]')).not.toBeNull();
  });

  it('supports WindowBehaviorsTab "Sabit Boyut" fixed dimensions and live titlebar right-click open-mode switching', () => {
    renderWorkspace('fixed-mode-guard');

    fireEvent.click(screen.getByTestId('osgl-open-theme-studio-btn'));
    const studio = screen.getByTestId('os-theme-studio-panel');
    fireEvent.click(within(studio).getByTestId('os-theme-tab-windows'));

    const fixedModeBtn = within(studio).getByTestId('window-open-mode-fixed');
    fireEvent.click(fixedModeBtn);
    expect(within(studio).getByText('1080 × 720 px')).toBeInTheDocument();

    // Open students app -> must open unmaximized at exact fixed 1080x720 bounds
    const studentsTile = document.querySelector('[data-osgl-app-icon="students"]') as HTMLElement;
    fireEvent.click(studentsTile);

    const studentsWin = document.querySelector('[data-osgl-window-app="students"]') as HTMLElement;
    expect(studentsWin).not.toBeNull();
    expect(studentsWin.getAttribute('data-osgl-window-maximized')).toBe('false');
    expect(studentsWin.style.width).toBe('1080px');
    expect(studentsWin.style.height).toBe('720px');

    // Right-click open window titlebar -> switch live window to "Daima Tam Ekran"
    const titlebar = studentsWin.querySelector('[data-osgl-window-titlebar="true"]') as HTMLElement;
    fireEvent.contextMenu(titlebar, { clientX: 300, clientY: 60 });
    const titleContextMenu = document.querySelector('[data-macos-context="true"]') as HTMLElement;
    expect(titleContextMenu).not.toBeNull();
    expect(within(titleContextMenu).getByText('Pencere Açılış Modu')).toBeInTheDocument();
    fireEvent.click(within(titleContextMenu).getByText('Daima Tam Ekran'));

    expect(studentsWin.getAttribute('data-osgl-window-maximized')).toBe('true');

    // Right-click titlebar again -> "Genel Ayarı Kullan" restores fixed 1080x720 mode
    fireEvent.contextMenu(titlebar, { clientX: 300, clientY: 60 });
    const resetContextMenu = document.querySelector('[data-macos-context="true"]') as HTMLElement;
    fireEvent.click(within(resetContextMenu).getByText('Genel Ayarı Kullan'));
    expect(studentsWin.getAttribute('data-osgl-window-maximized')).toBe('false');
    expect(studentsWin.style.width).toBe('1080px');
    expect(studentsWin.style.height).toBe('720px');
  });

  it('CommandPalette resets search query whenever reopened and matches multi-token Turkish queries', () => {
    function PaletteHarness() {
      const [open, setOpen] = useState(true);
      return (
        <div>
          <button type="button" onClick={() => setOpen((v) => !v)}>
            toggle-palette
          </button>
          <CommandPalette
            open={open}
            onClose={() => setOpen(false)}
            actions={[
              {
                id: 'student-1',
                title: 'Efe Can Yılmaz — 10/A Öğrenci Kartı',
                subtitle: 'Öğrenci profili ve tahsilat özeti',
                category: 'Öğrenciler',
                onSelect: () => {},
              },
              {
                id: 'arrange-1',
                title: 'Pencereleri Yan Yana Diz',
                category: 'Pencere Yönetimi',
                onSelect: () => {},
              },
            ]}
          />
        </div>
      );
    }

    render(<PaletteHarness />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'efe yilmaz' } });
    expect(input.value).toBe('efe yilmaz');
    expect(screen.getByText('Efe Can Yılmaz — 10/A Öğrenci Kartı')).toBeInTheDocument();

    // Close and reopen -> query must reset to empty string (commit a697071)
    fireEvent.click(screen.getByText('toggle-palette'));
    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.click(screen.getByText('toggle-palette'));
    const reopenedInput = screen.getByRole('textbox') as HTMLInputElement;
    expect(reopenedInput.value).toBe('');
  });
});
