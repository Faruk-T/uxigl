// @vitest-environment jsdom
import React, { useState } from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, within, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';

vi.hoisted(() => {
  (globalThis as unknown as { __UXIGL_VERSION__: string }).__UXIGL_VERSION__ = '3.0.8';
});

import { ThemeProvider, useTheme } from '../../src/providers/ThemeProvider';
import { ThemeStudioDrawer } from '../../src/features/theme-studio/ThemeStudioDrawer';
import { WorkspaceShellGallery } from '../../src/features/theme-studio/WorkspaceShellGallery';
import {
  OSThemeStudioPanel,
  type OSThemeStudioProps,
} from '../../src/features/osgl/OSThemeStudioPanel';
import type { WorkspaceShellPreset } from '../../src/core/contracts/ThemeContract';

function OSThemeStudioHarness() {
  const theme = useTheme();
  const props: OSThemeStudioProps = {
    theme,
    wallpaper: 'sequoia',
    setWallpaper: vi.fn(),
    bgMode: 'aurora',
    setBgMode: vi.fn(),
    solidBgColor: '#0f172a',
    setSolidBgColor: vi.fn(),
    bgGradColor1: '#1d4ed8',
    setBgGradColor2: vi.fn(),
    bgGradColor2: '#06b6d4',
    setBgGradColor1: vi.fn(),
    customBgUrl: '',
    setCustomBgUrl: vi.fn(),
    uploadedBgDataUrl: '',
    setUploadedBgDataUrl: vi.fn(),
    qualityMode: 'quality',
    setQualityMode: vi.fn(),
    dockVisible: true,
    setDockVisible: vi.fn(),
    widgetsVisible: true,
    setWidgetsVisible: vi.fn(),
    windowAnimation: true,
    setWindowAnimation: vi.fn(),
    windowControlsSide: 'right',
    setWindowControlsSide: vi.fn(),
    iconBgStyle: 'vivid',
    setIconBgStyle: vi.fn(),
    iconSizePx: 54,
    setIconSizePx: vi.fn(),
  };

  return <OSThemeStudioPanel {...props} />;
}

describe('Theme Studio & OS Theme Studio — WAI-ARIA & Keyboard Navigation', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('ThemeStudioDrawer: renders modal dialog and wires vertical tablist, roving tabIndex, and tabpanel semantics', () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <ThemeProvider>
        <ThemeStudioDrawer open={false} onClose={onClose} />
      </ThemeProvider>
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    rerender(
      <ThemeProvider>
        <ThemeStudioDrawer open={true} onClose={onClose} />
      </ThemeProvider>
    );

    const dialog = screen.getByRole('dialog', {
      name: 'uxiGL Tema & Görünüm Stüdyosu',
    });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    const tablist = screen.getByRole('tablist', {
      name: 'Tema Stüdyosu Kategorileri',
    });
    expect(tablist).toHaveAttribute('aria-orientation', 'vertical');

    const tabs = within(tablist).getAllByRole('tab');
    expect(tabs).toHaveLength(5);
    expect(tabs[0]).toHaveTextContent('Kabuk & Görünüm');
    expect(tabs[3]).toHaveTextContent('Performans');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('tabindex', '0');

    for (let i = 1; i < tabs.length; i++) {
      expect(tabs[i]).toHaveAttribute('aria-selected', 'false');
      expect(tabs[i]).toHaveAttribute('tabindex', '-1');
    }

    const panel = screen.getByRole('tabpanel');
    expect(panel).toHaveAttribute('id', tabs[0].getAttribute('aria-controls'));
    expect(panel).toHaveAttribute('aria-labelledby', tabs[0].getAttribute('id'));
  });

  it('ThemeStudioDrawer: navigates vertical tabs via ArrowDown, ArrowUp wrap-around, End, Home, and closes on Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <ThemeProvider>
        <ThemeStudioDrawer open={true} onClose={onClose} />
      </ThemeProvider>
    );

    const tablist = screen.getByRole('tablist', {
      name: 'Tema Stüdyosu Kategorileri',
    });
    const tabs = within(tablist).getAllByRole('tab');
    tabs[0].focus();
    expect(tabs[0]).toHaveFocus();

    // ArrowDown -> moves to second tab ('Renkler & Kenarlık')
    await user.keyboard('{ArrowDown}');
    expect(tabs[1]).toHaveFocus();
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveAttribute('tabindex', '0');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'false');
    expect(tabs[0]).toHaveAttribute('tabindex', '-1');
    let panel = screen.getByRole('tabpanel');
    expect(panel).toHaveAttribute('id', tabs[1].getAttribute('aria-controls'));
    expect(panel).toHaveAttribute('aria-labelledby', tabs[1].getAttribute('id'));

    // ArrowUp -> returns to first tab, then another ArrowUp wraps to last tab ('Efektler & Dışa Aktar')
    await user.keyboard('{ArrowUp}');
    expect(tabs[0]).toHaveFocus();
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{ArrowUp}');
    expect(tabs[4]).toHaveFocus();
    expect(tabs[4]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[4]).toHaveAttribute('tabindex', '0');
    panel = screen.getByRole('tabpanel');
    expect(panel).toHaveAttribute('id', tabs[4].getAttribute('aria-controls'));
    expect(panel).toHaveAttribute('aria-labelledby', tabs[4].getAttribute('id'));

    // Home -> jumps to first tab
    await user.keyboard('{Home}');
    expect(tabs[0]).toHaveFocus();
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    // End -> jumps to last tab
    await user.keyboard('{End}');
    expect(tabs[4]).toHaveFocus();
    expect(tabs[4]).toHaveAttribute('aria-selected', 'true');

    // Escape -> invokes onClose
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('WorkspaceShellGallery: reflects aria-pressed on Role Default and shell preset cards when switching selections', async () => {
    const user = userEvent.setup();
    const onChangeSpy = vi.fn();

    function StatefulGalleryHarness() {
      const [shell, setShell] = useState<WorkspaceShellPreset>('auto');
      return (
        <WorkspaceShellGallery
          value={shell}
          defaultRoleShell="enterprisegl"
          onChange={(next) => {
            onChangeSpy(next);
            setShell(next);
          }}
        />
      );
    }

    render(<StatefulGalleryHarness />);

    const autoBtn = screen.getByTestId('uxigl-shell-card-auto');
    const enterpriseCard = screen.getByTestId('uxigl-shell-card-enterprisegl');
    const osglCard = screen.getByTestId('uxigl-shell-card-osgl');
    const flowCard = screen.getByTestId('uxigl-shell-card-flowgl');

    // Initial 'auto' state with defaultRoleShell='enterprisegl'
    expect(autoBtn).toHaveAttribute('aria-pressed', 'true');
    expect(enterpriseCard).toHaveAttribute('aria-pressed', 'true');
    expect(osglCard).toHaveAttribute('aria-pressed', 'false');
    expect(flowCard).toHaveAttribute('aria-pressed', 'false');

    // Selecting a concrete preset ('osgl') updates aria-pressed accordingly
    await user.click(osglCard);
    expect(onChangeSpy).toHaveBeenLastCalledWith('osgl');
    expect(osglCard).toHaveAttribute('aria-pressed', 'true');
    expect(autoBtn).toHaveAttribute('aria-pressed', 'false');
    expect(enterpriseCard).toHaveAttribute('aria-pressed', 'false');

    // Clicking Role Default switches back to 'auto'
    await user.click(autoBtn);
    expect(onChangeSpy).toHaveBeenLastCalledWith('auto');
    expect(autoBtn).toHaveAttribute('aria-pressed', 'true');
    expect(enterpriseCard).toHaveAttribute('aria-pressed', 'true');
    expect(osglCard).toHaveAttribute('aria-pressed', 'false');
  });

  it('OSThemeStudioPanel: wires vertical tablist/tabpanel semantics and supports ArrowDown, ArrowUp wrap-around, End, and Home keyboard navigation', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <OSThemeStudioHarness />
      </ThemeProvider>
    );

    const tablist = screen.getByRole('tablist', {
      name: 'Tema Ayarları Kategorileri',
    });
    expect(tablist).toHaveAttribute('aria-orientation', 'vertical');

    const tabs = within(tablist).getAllByRole('tab');
    expect(tabs).toHaveLength(7);
    expect(tabs[0]).toHaveTextContent('Görünüm');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('tabindex', '0');

    for (let i = 1; i < tabs.length; i++) {
      expect(tabs[i]).toHaveAttribute('aria-selected', 'false');
      expect(tabs[i]).toHaveAttribute('tabindex', '-1');
    }

    let panel = screen.getByRole('tabpanel');
    expect(panel).toHaveAttribute('id', tabs[0].getAttribute('aria-controls'));
    expect(panel).toHaveAttribute('aria-labelledby', tabs[0].getAttribute('id'));
    expect(
      screen.getByRole('heading', { name: 'Görünüm' })
    ).toBeInTheDocument();

    // Focus first tab and navigate with ArrowDown -> 'Duvar Kağıdı'
    tabs[0].focus();
    expect(tabs[0]).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(tabs[1]).toHaveFocus();
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveAttribute('tabindex', '0');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'false');
    expect(tabs[0]).toHaveAttribute('tabindex', '-1');
    panel = screen.getByRole('tabpanel');
    expect(panel).toHaveAttribute('id', tabs[1].getAttribute('aria-controls'));
    expect(panel).toHaveAttribute('aria-labelledby', tabs[1].getAttribute('id'));
    expect(
      screen.getByRole('heading', { name: 'Duvar Kağıdı' })
    ).toBeInTheDocument();

    // ArrowUp to first tab, then ArrowUp wraps to last tab ('Performans')
    await user.keyboard('{ArrowUp}{ArrowUp}');
    expect(tabs[6]).toHaveFocus();
    expect(tabs[6]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[6]).toHaveAttribute('tabindex', '0');
    panel = screen.getByRole('tabpanel');
    expect(panel).toHaveAttribute('id', tabs[6].getAttribute('aria-controls'));
    expect(panel).toHaveAttribute('aria-labelledby', tabs[6].getAttribute('id'));
    expect(
      screen.getByRole('heading', { name: 'Performans' })
    ).toBeInTheDocument();

    // Home -> jumps to first tab ('Görünüm')
    await user.keyboard('{Home}');
    expect(tabs[0]).toHaveFocus();
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('heading', { name: 'Görünüm' })
    ).toBeInTheDocument();

    // End -> jumps to last tab ('Performans & Sıfırla')
    await user.keyboard('{End}');
    expect(tabs[6]).toHaveFocus();
    expect(tabs[6]).toHaveAttribute('aria-selected', 'true');
    panel = screen.getByRole('tabpanel');
    expect(panel).toHaveAttribute('id', tabs[6].getAttribute('aria-controls'));
    expect(panel).toHaveAttribute('aria-labelledby', tabs[6].getAttribute('id'));
  });

  it('OSThemeStudioPanel: applies edits live on screen immediately, defers localStorage persistence until Değişiklikleri Kaydet, and supports Vazgeç & Varsayılanlara Dön', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    const setIconBgStyle = vi.fn();
    const setWindowHeaderColorMode = vi.fn();
    const setIconGlyphScale = vi.fn();
    const setIconSizePx = vi.fn();
    const onThemePreviewChange = vi.fn();
    const onSaveThemeChanges = vi.fn();
    const onDiscardThemeChanges = vi.fn();

    function ControlledHarness() {
      const theme = useTheme();
      return (
        <OSThemeStudioPanel
          theme={theme}
          wallpaper="sequoia"
          setWallpaper={vi.fn()}
          bgMode="aurora"
          setBgMode={vi.fn()}
          solidBgColor="#0f172a"
          setSolidBgColor={vi.fn()}
          bgGradColor1="#1d4ed8"
          setBgGradColor1={vi.fn()}
          bgGradColor2="#06b6d4"
          setBgGradColor2={vi.fn()}
          customBgUrl=""
          setCustomBgUrl={vi.fn()}
          uploadedBgDataUrl=""
          setUploadedBgDataUrl={vi.fn()}
          qualityMode="quality"
          setQualityMode={vi.fn()}
          dockVisible={true}
          setDockVisible={vi.fn()}
          widgetsVisible={true}
          setWidgetsVisible={vi.fn()}
          windowAnimation={true}
          setWindowAnimation={vi.fn()}
          windowControlsSide="right"
          setWindowControlsSide={vi.fn()}
          windowHeaderColorMode="default"
          setWindowHeaderColorMode={setWindowHeaderColorMode}
          iconBgStyle="vivid"
          setIconBgStyle={setIconBgStyle}
          iconSizePx={60}
          setIconSizePx={setIconSizePx}
          iconGlyphScale={100}
          setIconGlyphScale={setIconGlyphScale}
          onThemePreviewChange={onThemePreviewChange}
          onSaveThemeChanges={onSaveThemeChanges}
          onDiscardThemeChanges={onDiscardThemeChanges}
        />
      );
    }

    render(
      <ThemeProvider>
        <ControlledHarness />
      </ThemeProvider>
    );

    const saveBtn = screen.getByTestId('os-theme-save-changes');
    const resetBtn = screen.getByTestId('os-theme-reset-tab-defaults');
    expect(saveBtn).toBeDisabled();
    expect(resetBtn).toBeInTheDocument();

    // Switch to Pencere Davranışları tab: footer remains visible
    await user.click(screen.getByTestId('os-theme-tab-windows'));
    expect(screen.getByTestId('os-theme-studio-footer')).toBeInTheDocument();
    await user.click(screen.getByTestId('window-header-color-full'));

    // Applies live immediately on screen, without saving yet
    expect(setWindowHeaderColorMode).toHaveBeenCalledWith('full');
    expect(onThemePreviewChange).toHaveBeenCalled();
    expect(onSaveThemeChanges).not.toHaveBeenCalled();
    expect(saveBtn).toBeEnabled();

    // Clicking Vazgeç reverts back to 'default'
    await user.click(screen.getByTestId('os-theme-discard-changes'));
    expect(setWindowHeaderColorMode).toHaveBeenLastCalledWith('default');
    expect(onDiscardThemeChanges).toHaveBeenCalled();
    expect(saveBtn).toBeDisabled();

    // Change again and save
    await user.click(screen.getByTestId('window-header-color-full'));
    await user.click(saveBtn);
    expect(onSaveThemeChanges).toHaveBeenCalledTimes(1);

    // Switch to Simgeler tab and verify İkon Sembol Boyutu + live preview + deferred localStorage save
    await user.click(screen.getByTestId('os-theme-tab-icons'));
    expect(screen.getByText('İkon Sembol Boyutu')).toBeInTheDocument();

    await user.click(screen.getByText('Liquid Glass'));
    expect(setIconBgStyle).toHaveBeenCalledWith('glass');
    expect(onSaveThemeChanges).toHaveBeenCalledTimes(1);

    // Change iconFilled (ThemeProvider preference) -> updates live without writing to localStorage yet
    await user.click(screen.getByText('Dolgulu'));
    const storedBeforeSave = JSON.parse(
      window.localStorage.getItem('uxu.theme.preferences') ?? '{}'
    );
    expect(storedBeforeSave.iconFilled).toBe(false);

    // Seed uxiGL, OSGL, and an unrelated third-party localStorage key
    window.localStorage.setItem('uxu.macosgl.state.v1', '{"folders":["test"]}');
    window.localStorage.setItem('uxigl.osgl.calendar.v1', '[{"id":"1"}]');
    window.localStorage.setItem('osgl-icon-label-scale', '1.2');
    window.localStorage.setItem('unrelated.app.key', 'keep-me');

    // Clicking Varsayılanlara Dön opens the uxiGL confirm Modal instead of resetting immediately
    await user.click(screen.getByTestId('os-theme-reset-tab-defaults'));
    expect(screen.getByTestId('os-theme-reset-confirm')).toBeInTheDocument();
    expect(window.localStorage.getItem('uxu.macosgl.state.v1')).toBe('{"folders":["test"]}');

    // Cancelling closes the modal without clearing localStorage
    await user.click(screen.getByTestId('os-theme-reset-cancel'));
    expect(screen.queryByTestId('os-theme-reset-confirm')).not.toBeInTheDocument();
    expect(window.localStorage.getItem('uxu.macosgl.state.v1')).toBe('{"folders":["test"]}');

    // Confirming resets defaults and clears all uxiGL / OSGL localStorage state
    await user.click(screen.getByTestId('os-theme-reset-tab-defaults'));
    await user.click(screen.getByTestId('os-theme-reset-confirm'));
    expect(setIconBgStyle).toHaveBeenLastCalledWith('vivid');
    expect(onSaveThemeChanges).toHaveBeenCalledTimes(1);
    expect(window.localStorage.getItem('uxu.macosgl.state.v1')).toBeNull();
    expect(window.localStorage.getItem('uxigl.osgl.calendar.v1')).toBeNull();
    expect(window.localStorage.getItem('osgl-icon-label-scale')).toBeNull();
    expect(window.localStorage.getItem('uxu.theme.preferences')).toBeNull();
    expect(window.localStorage.getItem('unrelated.app.key')).toBe('keep-me');

    // Change again and save -> now persists to localStorage and calls onSaveThemeChanges
    await user.click(screen.getByText('Liquid Glass'));
    await user.click(screen.getByText('Dolgulu'));
    await user.click(screen.getByTestId('os-theme-save-changes'));
    expect(onSaveThemeChanges).toHaveBeenCalledTimes(2);
    const storedAfterSave = JSON.parse(
      window.localStorage.getItem('uxu.theme.preferences') ?? '{}'
    );
    expect(storedAfterSave.iconFilled).toBe(true);
  });

  it('OSThemeStudioPanel: Varsayılanlara Dön opens uxiGL confirm Modal and clears all uxiGL/OSGL localStorage state on confirm', async () => {
    window.localStorage.clear();
    window.localStorage.setItem('uxu.macosgl.state.v1', '{"folders":["test"]}');
    window.localStorage.setItem('uxu.theme.preferences', '{"mode":"dark"}');
    window.localStorage.setItem('uxigl.osgl.calendar.v1', '[{"id":"1"}]');
    window.localStorage.setItem('osgl-icon-label-scale', '1.2');
    window.localStorage.setItem('unrelated.app.key', 'keep-me');

    const user = userEvent.setup();
    const onResetIcons = vi.fn();
    const onResetWidgets = vi.fn();

    function ResetHarness() {
      const theme = useTheme();
      return (
        <OSThemeStudioPanel
          theme={theme}
          wallpaper="sequoia"
          setWallpaper={vi.fn()}
          bgMode="aurora"
          setBgMode={vi.fn()}
          solidBgColor="#0f172a"
          setSolidBgColor={vi.fn()}
          bgGradColor1="#1d4ed8"
          setBgGradColor1={vi.fn()}
          bgGradColor2="#06b6d4"
          setBgGradColor2={vi.fn()}
          customBgUrl=""
          setCustomBgUrl={vi.fn()}
          uploadedBgDataUrl=""
          setUploadedBgDataUrl={vi.fn()}
          qualityMode="quality"
          setQualityMode={vi.fn()}
          dockVisible={true}
          setDockVisible={vi.fn()}
          widgetsVisible={true}
          setWidgetsVisible={vi.fn()}
          windowAnimation={true}
          setWindowAnimation={vi.fn()}
          iconBgStyle="vivid"
          setIconBgStyle={vi.fn()}
          iconSizePx={60}
          setIconSizePx={vi.fn()}
          onResetIcons={onResetIcons}
          onResetWidgets={onResetWidgets}
        />
      );
    }

    render(
      <ThemeProvider>
        <ResetHarness />
      </ThemeProvider>
    );

    await user.click(screen.getByTestId('os-theme-reset-tab-defaults'));
    expect(screen.getByTestId('os-theme-reset-confirm')).toBeInTheDocument();

    // Cancel keeps all localStorage intact
    await user.click(screen.getByTestId('os-theme-reset-cancel'));
    expect(screen.queryByTestId('os-theme-reset-confirm')).not.toBeInTheDocument();
    expect(window.localStorage.getItem('uxu.macosgl.state.v1')).toBe('{"folders":["test"]}');

    // Confirm clears all uxiGL/OSGL localStorage keys and invokes reset callbacks
    await user.click(screen.getByTestId('os-theme-reset-tab-defaults'));
    await user.click(screen.getByTestId('os-theme-reset-confirm'));
    expect(onResetIcons).toHaveBeenCalledTimes(1);
    expect(onResetWidgets).toHaveBeenCalledTimes(1);
    expect(window.localStorage.getItem('uxu.macosgl.state.v1')).toBeNull();
    expect(window.localStorage.getItem('uxu.theme.preferences')).toBeNull();
    expect(window.localStorage.getItem('uxigl.osgl.calendar.v1')).toBeNull();
    expect(window.localStorage.getItem('osgl-icon-label-scale')).toBeNull();
    expect(window.localStorage.getItem('unrelated.app.key')).toBe('keep-me');
  });
});
