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

describe('IsoGLDemo — WebGL Isometric Modular Desktop', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders tactical login gate, switches domain blueprints, and enters command center', () => {
    renderIsoGL();

    expect(screen.getByTestId('isogl-login-gate')).toBeInTheDocument();
    expect(screen.getByText('Saha & QC/QA Komuta')).toBeInTheDocument();

    // Switch blueprint to Education Campus ERP on login gate
    fireEvent.click(screen.getByRole('radio', { name: /Kampüs ERP/i }));
    expect(screen.getByText('Eğitim Kampüsü Komuta')).toBeInTheDocument();

    // Enter command center
    fireEvent.click(screen.getByTestId('isogl-enter-btn'));
    expect(screen.queryByTestId('isogl-login-gate')).not.toBeInTheDocument();
    expect(screen.getByTestId('isogl-top-hud')).toBeInTheDocument();
    expect(screen.getByTestId('isogl-build-dock')).toBeInTheDocument();
    expect(screen.getByTestId('isogl-facility-cmp-school')).toBeInTheDocument();
  });

  it('opens draggable game windows when clicking facilities and supports tab switching & connected jumps', () => {
    renderIsoGL({ skipLogin: true, initialBlueprintId: 'industrial-erp' });

    fireEvent.click(screen.getByTestId('isogl-facility-ind-qc'));
    const qcWin = screen.getByTestId('isogl-window-ind-qc');
    expect(qcWin).toBeInTheDocument();

    // Switch module tab inside game window
    fireEvent.click(screen.getByRole('tab', { name: 'Onay' }));
    expect(screen.getByText('ISO 3834 Dosyası')).toBeInTheDocument();

    // Minimize window and restore from dock tray
    fireEvent.click(screen.getByRole('button', { name: 'Küçült' }));
    expect(screen.queryByTestId('isogl-window-ind-qc')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Kaynak QC/QA' }));
    expect(screen.getByTestId('isogl-window-ind-qc')).toBeInTheDocument();
  });

  it('supports connect tool mode and build catalog palette', () => {
    renderIsoGL({ skipLogin: true });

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
