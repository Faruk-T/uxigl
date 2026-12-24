// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { afterEach, describe, expect, it, beforeEach } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { IsoGLDemo } from '../../src/features/demos/IsoGLDemo';
import { CAMPUS_ERP_BLUEPRINT } from '../../src/features/demos/isogl/blueprints/campusBlueprint';

function renderIsoGL(props?: React.ComponentProps<typeof IsoGLDemo>) {
  return render(
    <ThemeProvider>
      <IsoGLDemo {...props} />
    </ThemeProvider>,
  );
}

describe('IsoGLDemo — Isometric OSGL Desktop', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders login gate with uxiGL Isometric OS default and enters the desktop', () => {
    renderIsoGL();

    expect(screen.getByTestId('isogl-login-gate')).toBeInTheDocument();
    expect(screen.getByText('uxiGL İzometrik İşletim Sistemi')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('isogl-enter-btn'));
    expect(screen.queryByTestId('isogl-login-gate')).not.toBeInTheDocument();
    expect(screen.getByTestId('isogl-top-hud')).toBeInTheDocument();
    expect(screen.getByTestId('isogl-facility-overview')).toBeInTheDocument();
    expect(screen.getByTestId('isogl-facility-calendar')).toBeInTheDocument();
    expect(screen.getByTestId('isogl-facility-forms')).toBeInTheDocument();
  });

  it('opens right-click context menu on a module to resize span (1x1 -> 2x2) and toggles live OSGL widgets', () => {
    renderIsoGL({ skipLogin: true });

    // Right-click a facility tag to open context menu
    fireEvent.contextMenu(screen.getByTestId('isogl-facility-forms'));
    expect(screen.getByTestId('isogl-context-menu')).toBeInTheDocument();
    expect(screen.getByTestId('isogl-ctx-span-2')).toBeInTheDocument();

    // Resize Forms module to 2x2
    fireEvent.click(screen.getByTestId('isogl-ctx-span-2'));
    expect(screen.queryByTestId('isogl-context-menu')).not.toBeInTheDocument();

    // Toggle live OSGL DesktopWidgets overlay
    fireEvent.click(screen.getByTestId('isogl-widgets-toggle'));
    expect(screen.getByTestId('isogl-widgets-layer')).toBeInTheDocument();
  });

  it('opens OSGL FloatingWindows for domain blueprints and supports connect/build tools', () => {
    renderIsoGL({ skipLogin: true, initialBlueprintId: 'industrial-erp' });

    fireEvent.click(screen.getByTestId('isogl-facility-ind-qc'));
    expect(screen.getByTestId('isogl-window-body-ind-qc')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('isogl-tool-connect'));
    expect(screen.getByText('Kaynak binaya tıkla')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('isogl-tool-build'));
    expect(screen.getByRole('listbox', { name: 'İnşa Kataloğu' })).toBeInTheDocument();
  });

  it('supports DDD custom blueprint injection and custom module renderer', () => {
    renderIsoGL({
      skipLogin: true,
      blueprint: CAMPUS_ERP_BLUEPRINT,
      renderModuleContent: (facility, mod) => (
        <div data-testid="custom-ddd-body">
          {facility.code}:{mod.id}
        </div>
      ),
    });

    fireEvent.click(screen.getByTestId('isogl-facility-cmp-finance'));
    expect(screen.getByTestId('custom-ddd-body')).toHaveTextContent('MHS-02:billing');
  });
});
