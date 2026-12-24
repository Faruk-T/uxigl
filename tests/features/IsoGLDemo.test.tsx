// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { afterEach, describe, expect, it, beforeEach } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { IsoGLDemo } from '../../src/features/demos/IsoGLDemo';
import { CAMPUS_ERP_BLUEPRINT } from '../../src/features/demos/isogl/blueprints/campusBlueprint';
import { UXIGL_OS_BLUEPRINT } from '../../src/features/demos/isogl/blueprints/uxiglOsBlueprint';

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

  it('renders isometric login page with 3D uxiGL logo, validates credentials, and enters the desktop', () => {
    renderIsoGL();

    expect(screen.getByTestId('isogl-login-gate')).toBeInTheDocument();
    const logo = screen.getByTestId('isogl-3d-logo');
    expect(logo).toHaveAttribute(
      'src',
      '/demos/isogl/sprites/iso-uxigl-logo.png',
    );
    expect(logo).toHaveAttribute('width', '304');
    expect(logo).toHaveAttribute('height', '304');
    expect(screen.getByRole('heading', { name: 'uxiGL' })).toBeInTheDocument();
    expect(screen.queryByText(/WebGL 3D İzometrik/i)).not.toBeInTheDocument();
    expect(screen.queryByText('Çalışma Alanı')).not.toBeInTheDocument();
    expect(
      screen.queryByText('uxiGL İzometrik İşletim Sistemi'),
    ).not.toBeInTheDocument();

    // Empty email validation keeps user on the login page
    const emailInput = screen.getByTestId('isogl-login-email');
    fireEvent.change(emailInput, { target: { value: '' } });
    fireEvent.click(screen.getByTestId('isogl-enter-btn'));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByTestId('isogl-login-gate')).toBeInTheDocument();

    // Filling credentials submits cleanly and enters the isometric desktop
    fireEvent.change(emailInput, { target: { value: 'admin@uxigl.io' } });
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

  it('defaults to hover label visibility and switches between hover, always, and hidden in Settings popover', () => {
    renderIsoGL({ skipLogin: true });

    const labelLayer = screen.getByTestId('isogl-label-layer');
    const overviewTag = screen.getByTestId('isogl-facility-overview');

    // Default mode is 'hover': tags are hidden until hovered
    expect(labelLayer).toHaveAttribute('data-label-visibility', 'hover');
    expect(overviewTag).not.toHaveClass('is-visible');

    // Hovering a tag reveals it; leaving hides it again
    fireEvent.pointerEnter(overviewTag);
    expect(overviewTag).toHaveClass('is-visible');
    fireEvent.pointerLeave(overviewTag);
    expect(overviewTag).not.toHaveClass('is-visible');

    // Open Settings popover and switch to 'always'
    fireEvent.click(screen.getByTestId('isogl-settings-toggle'));
    expect(screen.getByTestId('isogl-settings-popover')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('isogl-label-mode-always'));
    expect(screen.getByTestId('isogl-label-layer')).toHaveAttribute(
      'data-label-visibility',
      'always',
    );
    expect(screen.getByTestId('isogl-facility-overview')).toHaveClass('is-visible');

    // Switch to 'hidden': label layer is completely removed from DOM
    fireEvent.click(screen.getByTestId('isogl-label-mode-hidden'));
    expect(screen.queryByTestId('isogl-label-layer')).not.toBeInTheDocument();
    expect(screen.queryByTestId('isogl-facility-overview')).not.toBeInTheDocument();

    // Preference persists across remounts
    cleanup();
    renderIsoGL({ skipLogin: true });
    expect(screen.queryByTestId('isogl-label-layer')).not.toBeInTheDocument();
  });

  it('respects defaultLabelVisibility prop when no saved preference exists', () => {
    renderIsoGL({ skipLogin: true, defaultLabelVisibility: 'always' });
    expect(screen.getByTestId('isogl-label-layer')).toHaveAttribute(
      'data-label-visibility',
      'always',
    );
    expect(screen.getByTestId('isogl-facility-overview')).toHaveClass('is-visible');
  });

  it('applies performant Liquid Glass hosts to dock capsules and only the active tool/palette item', () => {
    renderIsoGL({ skipLogin: true });

    const dock = screen.getByTestId('isogl-build-dock');
    const selectBtn = screen.getByTestId('isogl-tool-select');
    const buildBtn = screen.getByTestId('isogl-tool-build');

    // Outer tool dock bar is a shared glass capsule
    const dockBar = dock.querySelector('.iso-dock-bar');
    expect(dockBar).toHaveAttribute('data-glass-host');

    // Only the active tool button mounts a glass control host (keeps WebGL view count low)
    expect(selectBtn).toHaveAttribute('data-glass-host');
    expect(buildBtn).not.toHaveAttribute('data-glass-host');

    // Switching to Build mode moves the active glass host and opens the shared glass build palette
    fireEvent.click(buildBtn);
    expect(buildBtn).toHaveAttribute('data-glass-host');
    expect(selectBtn).not.toHaveAttribute('data-glass-host');

    const palette = dock.querySelector('.iso-build-palette');
    expect(palette).toHaveAttribute('data-glass-host');

    const options = screen.getAllByRole('option');
    const activeGlassOptions = options.filter((el) =>
      el.hasAttribute('data-glass-host'),
    );
    expect(activeGlassOptions).toHaveLength(1);
    expect(activeGlassOptions[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('anchors the default uxiGL 3D isometric logo at center with all modules linked and supports custom brandLogo override', () => {
    const hub = UXIGL_OS_BLUEPRINT.facilities.find((f) => f.isNexus);
    expect(hub).toBeDefined();
    expect(hub?.spriteKey).toBe('iso-uxigl-logo');
    expect(hub?.grid).toEqual({ gx: 0, gy: 0 });
    expect(hub?.span).toBe(2);

    // Every non-hub module in UXIGL_OS_BLUEPRINT connects to the central logo hub
    const nonHubIds = UXIGL_OS_BLUEPRINT.facilities
      .filter((f) => f.id !== hub?.id)
      .map((f) => f.id);
    for (const id of nonHubIds) {
      const linkedToHub = UXIGL_OS_BLUEPRINT.links.some(
        (l) =>
          (l.fromId === id && l.toId === hub?.id) ||
          (l.toId === id && l.fromId === hub?.id),
      );
      expect(linkedToHub).toBe(true);
    }

    // Custom brandLogo prop updates login page, HUD, and central hub label
    renderIsoGL({
      brandLogo: {
        name: 'Acme OS',
        subtitle: 'Acme İzometrik Operasyon Merkezi',
        src: '/custom/acme-iso.png',
      },
    });
    expect(screen.getByTestId('isogl-3d-logo')).toHaveAttribute(
      'src',
      '/custom/acme-iso.png',
    );
    expect(screen.getByText('Acme OS')).toBeInTheDocument();
    expect(screen.getByText('Acme İzometrik Operasyon Merkezi')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('isogl-enter-btn'));
    expect(screen.getByTestId('isogl-hud-logo')).toHaveAttribute(
      'src',
      '/custom/acme-iso.png',
    );
    expect(screen.getByTestId('isogl-facility-overview')).toHaveTextContent(
      'Acme OS',
    );
  });
});
