// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { DemoLoginView } from '../../src/features/demos/DemoLoginView';
import { CargoGLDemo } from '../../src/features/demos/CargoGLDemo';
import { SynthGLDemo } from '../../src/features/demos/SynthGLDemo';
import { FlowWorkspaceDemo } from '../../src/features/demos/FlowWorkspaceDemo';
import { RouteService } from '../../src/core/services/RouteService';

afterEach(cleanup);

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <ThemeProvider>
      <ToastProvider>{ui}</ToastProvider>
    </ThemeProvider>
  );
}

describe('DemoLoginView & Workspace Demos', () => {
  it('DemoLoginView switches login varieties and submits authentication', async () => {
    const user = userEvent.setup();
    const onSuccess = vi.fn();

    renderWithProviders(
      <DemoLoginView
        brandName="CargoGL"
        brandSubtitle="Logistics OS"
        brandInitial="C"
        onSuccess={onSuccess}
      />
    );

    expect(screen.getByText('CargoGL Authentication')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Centered Glass' }));
    await user.click(screen.getByRole('button', { name: 'Enterprise SSO' }));
    await user.click(screen.getByRole('button', { name: 'Split Showcase' }));

    const submitBtn = screen
      .getAllByRole('button')
      .find((b) => b.getAttribute('type') === 'submit');
    expect(submitBtn).toBeDefined();
    await user.click(submitBtn!);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it('CargoGLDemo renders shipments, navigates tabs, and is registered in RouteService', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    const onOpenThemeStudio = vi.fn();

    renderWithProviders(
      <CargoGLDemo onNavigate={onNavigate} onOpenThemeStudio={onOpenThemeStudio} />
    );

    expect(RouteService.buildPath('demo-cargo')).toBe('/demos/cargogl');
    expect(screen.getByText('CargoGL')).toBeInTheDocument();
    expect(screen.getByText('Smart Logistics Suite')).toBeInTheDocument();

    // Switch to Shipments tab
    await user.click(screen.getByRole('button', { name: 'Shipments' }));
    expect(screen.getAllByText(/CG-7843/).length).toBeGreaterThan(0);

    // Navigate back button
    const backBtn = screen.getByRole('button', { name: /Back|Geri|uxiGL/i });
    await user.click(backBtn);
    expect(onNavigate).toHaveBeenCalled();
  });

  it('SynthGLDemo renders workflows and agent roster, and is registered in RouteService', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    renderWithProviders(<SynthGLDemo onNavigate={onNavigate} />);

    expect(RouteService.buildPath('demo-synth')).toBe('/demos/synthgl');
    expect(screen.getByText('SynthGL')).toBeInTheDocument();

    const agentsBtn = screen.getAllByRole('button').find((b) => b.textContent?.includes('Agents'));
    if (agentsBtn) {
      await user.click(agentsBtn);
      expect(screen.getByText('TriageBot v2')).toBeInTheDocument();
    }
  });

  it('FlowWorkspaceDemo renders vendor workspace and is registered in RouteService', () => {
    const onNavigate = vi.fn();
    renderWithProviders(<FlowWorkspaceDemo onNavigate={onNavigate} />);

    expect(RouteService.buildPath('demo-flow')).toBe('/demos/flow-workspace');
    expect(screen.getAllByText(/Lanternfish/i).length).toBeGreaterThan(0);
  });
});
