// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DocsI18nProvider } from '../../../src/features/docs/i18n';
import { OSGLWorkspaceSection } from '../../../src/features/docs/sections/OSGLWorkspaceSection';
import { ToastProvider } from '../../../src/providers/ToastProvider';

const EXPECTED_ANCHOR_IDS = [
  'doc-sec-osgl-overview',
  'doc-sec-osgl-props',
  'doc-sec-osgl-features-matrix',
  'doc-sec-osgl-magnetic-windows',
  'doc-sec-osgl-theming',
  'doc-sec-osgl-storage',
] as const;

function resetEnvironment(): void {
  localStorage.clear();
  document.documentElement.lang = '';
  window.history.replaceState({}, '', '/docs/osgl-workspace');
}

describe('OSGLWorkspaceSection — modular cards & i18n fallback', () => {
  beforeEach(() => {
    resetEnvironment();
  });

  afterEach(() => {
    cleanup();
    resetEnvironment();
  });

  it('renders all 6 section anchors and key OSGL contract tables', () => {
    const { container } = render(
      <ToastProvider>
        <DocsI18nProvider initialLocale="tr">
          <OSGLWorkspaceSection />
        </DocsI18nProvider>
      </ToastProvider>
    );

    for (const id of EXPECTED_ANCHOR_IDS) {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    }

    const propsCard = container.querySelector<HTMLElement>('#doc-sec-osgl-props');
    const themingCard = container.querySelector<HTMLElement>('#doc-sec-osgl-theming');
    expect(propsCard).not.toBeNull();
    expect(themingCard).not.toBeNull();
    expect(within(propsCard!).getByText('OSWorkspaceShellProps')).toBeInTheDocument();
    expect(within(propsCard!).getByText('OSWorkspaceApp')).toBeInTheDocument();
    expect(within(themingCard!).getByText('OSWallpaperId')).toBeInTheDocument();
  });

  it('switches TR and EN copy cleanly via DocsI18nProvider when isTR prop is omitted', () => {
    const { unmount } = render(
      <ToastProvider>
        <DocsI18nProvider initialLocale="tr">
          <OSGLWorkspaceSection />
        </DocsI18nProvider>
      </ToastProvider>
    );

    expect(
      screen.getByText('OSWorkspaceShell ile Kendi Masaüstü Uygulamanızı Kurun')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Duvar Kağıtları, Simge Stilleri & Tema Ayarları')
    ).toBeInTheDocument();
    unmount();

    render(
      <ToastProvider>
        <DocsI18nProvider initialLocale="en">
          <OSGLWorkspaceSection />
        </DocsI18nProvider>
      </ToastProvider>
    );

    expect(
      screen.getByText('Build Custom Desktop Apps with OSWorkspaceShell')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Wallpapers, Icon Styles & Built-in OS Theme Studio')
    ).toBeInTheDocument();
  });

  it('renders standalone outside DocsI18nProvider when explicit isTR={false} is passed', () => {
    const { container } = render(
      <ToastProvider>
        <OSGLWorkspaceSection isTR={false} />
      </ToastProvider>
    );

    expect(
      screen.getByText('Build Custom Desktop Apps with OSWorkspaceShell')
    ).toBeInTheDocument();
    expect(
      container.querySelector('#doc-sec-osgl-storage')
    ).toBeInTheDocument();
  });
});
