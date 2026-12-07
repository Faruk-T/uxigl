// @vitest-environment jsdom
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, renderHook, screen } from '@testing-library/react';
import { Modal } from '../../src/components/composites/Modal/Modal';
import { FloatingWindows } from '../../src/features/osgl/FloatingWindows';
import { TopMenuBar } from '../../src/features/osgl/TopMenuBar';
import { useFoldersAndDockState } from '../../src/features/osgl/useFoldersAndDockState';
import type { FloatingWindowState, OSWorkspaceApp, PersistedOSGLState } from '../../src/features/osgl/types';

describe('uxiGL UX simplification & modal safety guards', () => {
  it('prevents backdrop and Escape dismissal on Modal when disabled', () => {
    const onClose = vi.fn();
    render(
      <Modal
        open
        onClose={onClose}
        title="Öğrenci Kaydı"
        closeOnBackdropClick={false}
        closeOnEscape={false}
      >
        <div>Form içeriği</div>
      </Modal>
    );

    const backdrop = document.querySelector('.uxu-modal-backdrop') as HTMLElement;
    expect(backdrop).toBeTruthy();
    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(screen.getByLabelText('Pencereyi kapat'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('hides category prefix in FloatingWindows titlebar by default and shows it when enabled', () => {
    const apps: OSWorkspaceApp[] = [
      {
        id: 'pdks',
        label: 'PDKS',
        shortLabel: 'PDKS',
        googleIcon: 'badge',
        category: 'Personel İşlemleri',
        gradient: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
      },
    ];
    const windows: FloatingWindowState[] = [
      { id: 'w1', appId: 'pdks', x: 40, y: 40, width: 640, height: 480, zIndex: 10, minimized: false, maximized: false },
    ];
    const baseProps = {
      apps,
      windows,
      setWindows: vi.fn(),
      closingWindowIds: [],
      highlightedWindowId: null,
      windowAnimation: false,
      qualityMode: 'performance' as const,
      glassOpacity: 0.8,
      glassBlur: 0,
      paletteTokens: {
        primary: '#2563eb',
        bgElevated: '#ffffff',
        borderStrong: '#cbd5e1',
        borderSubtle: '#e2e8f0',
        surfaceTonal: '#f8fafc',
        textPrimary: '#0f172a',
      },
      onFocus: vi.fn(),
      onClose: vi.fn(),
      onMinimize: vi.fn(),
      onMaximize: vi.fn(),
      onFullscreen: vi.fn(),
      onSnapWindow: vi.fn(),
      renderWindowContent: () => <div>İçerik</div>,
      renderThemeStudio: () => null,
    };

    const { rerender } = render(<FloatingWindows {...baseProps} />);
    expect(screen.getByText('PDKS')).toBeTruthy();
    expect(screen.queryByText('Personel İşlemleri')).toBeNull();

    rerender(<FloatingWindows {...baseProps} showWindowCategoryPrefix />);
    expect(screen.getByText('Personel İşlemleri')).toBeTruthy();
  });

  it('renders TopMenuBar classic switch button as icon-only with tooltip', () => {
    render(
      <TopMenuBar
        brandTitle="DijiOS"
        apps={[]}
        appsByCategory={{}}
        activeMenu={null}
        setActiveMenu={vi.fn()}
        openApp={vi.fn()}
        activeWindowMaximized={false}
        activeWindowFullscreen={false}
        onMaximizeActive={vi.fn()}
        onFullscreenActive={vi.fn()}
        onSnapActiveWindow={vi.fn()}
        arrangeWindows={vi.fn()}
        closeAllWindows={vi.fn()}
        dockVisible
        widgetsVisible={false}
        windowControlsSide="right"
        onToggleWindowControlsSide={vi.fn()}
        isMobileViewport={false}
        showMobileLayout={false}
        previewDevice="auto"
        setPreviewDevice={vi.fn()}
        onSwitchToClassic={vi.fn()}
        onToggleMode={vi.fn()}
        onToggleDock={vi.fn()}
        onToggleWidgets={vi.fn()}
        onCreateFolder={vi.fn()}
        onOpenDockCustomizer={vi.fn()}
        onResetIcons={vi.fn()}
        onOpenSpotlight={vi.fn()}
        widgets={[]}
        enabledWidgets={{}}
        onToggleWidgetItem={vi.fn()}
        onCustomizeWidget={vi.fn()}
        onResetWidgetPositions={vi.fn()}
        isDark={false}
        locale="tr"
        barBg="rgba(255,255,255,0.8)"
        barBorder="rgba(0,0,0,0.1)"
        topTextColor="#0f172a"
        topTextShadow="none"
        topPillBg="rgba(0,0,0,0.06)"
        topPillBorder="rgba(0,0,0,0.1)"
        dropdownStyle={{}}
      />
    );

    const classicBtn = screen.getByTestId('osgl-switch-classic-btn');
    expect(classicBtn.textContent?.trim()).toBe('');
    expect(classicBtn.getAttribute('title')).toBeTruthy();
  });

  it('migrates stale persisted cat-* folders while preserving user-created custom folders when folderLayoutVersion increases', () => {
    const apps: OSWorkspaceApp[] = [
      { id: 'app-students', label: 'Öğrenciler', googleIcon: 'school', category: 'Öğrenciler', gradient: '#2563eb' },
      { id: 'app-reports', label: 'Raporlar', googleIcon: 'analytics', category: 'Raporlar', gradient: '#334155' },
      { id: 'app-custom', label: 'Notlar', googleIcon: 'note', category: 'Araçlar', gradient: '#10b981' },
    ];
    const staleSavedState = {
      folders: [
        { id: 'cat-reports', name: 'Raporlar & Aktarım', appIds: ['app-reports'] },
        { id: 'user-folder-1', name: 'Benim Klasörüm', appIds: ['app-custom'] },
      ],
      pinnedDockAppIds: ['app-reports'],
      folderLayoutVersion: 1,
    } as unknown as PersistedOSGLState;

    const { result } = renderHook(() =>
      useFoldersAndDockState({
        desktopApps: apps,
        defaultDockAppIds: ['app-students', 'app-reports'],
        defaultFolders: [
          { id: 'cat-reports', name: 'Raporlar', appIds: ['app-reports'] },
        ],
        folderLayoutVersion: 2,
        savedState: staleSavedState,
        scopeKey: 'test-migration-scope',
        iconSlots: {},
        setIconSlots: vi.fn(),
        notify: vi.fn(),
      })
    );

    expect(result.current.folders.map((f) => f.name)).toEqual(['Raporlar', 'Benim Klasörüm']);
    expect(result.current.effectiveDockIds).toEqual(['app-students', 'app-reports']);
  });
});
