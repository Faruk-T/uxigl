// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { AgoraGLDemo } from '../../src/features/demos/AgoraGLDemo';
import { RouteService } from '../../src/core/services/RouteService';

function renderAgora(mode: 'light' | 'dark' = 'dark') {
  return render(
    <ThemeProvider initialPreferences={{ mode }}>
      <ToastProvider>
        <AgoraGLDemo />
      </ToastProvider>
    </ThemeProvider>,
  );
}

describe('AgoraGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('registers /demos/agentman route and preserves /demos/agoragl alias', () => {
    expect(RouteService.buildPath('demo-agora', 'agentman')).toBe('/demos/agentman');
    expect(RouteService.parsePath('/demos/agentman')).toEqual({
      sectionId: 'demo-agora',
      subItemId: 'agentman',
      path: '/demos/agentman',
    });
    expect(RouteService.parsePath('/demos/agoragl')).toEqual({
      sectionId: 'demo-agora',
      subItemId: 'agentman',
      path: '/demos/agentman',
    });
  });

  it('renders dark and light modes without a macOS window header', () => {
    const { unmount } = renderAgora('dark');
    const root = screen.getByTestId('agoragl-demo-root');
    expect(root.className).toContain('is-dark');
    expect(screen.queryByPlaceholderText('Search or run a command...')).toBeNull();
    unmount();
    window.localStorage.clear();

    renderAgora('light');
    expect(screen.getByTestId('agoragl-demo-root').className).not.toContain('is-dark');
  });

  it('shows all 5 conversation step cards, transcript tooltip, and telemetry metrics', () => {
    renderAgora('dark');

    expect(screen.getByTestId('agora-step-01')).toBeInTheDocument();
    expect(screen.getByTestId('agora-step-02')).toBeInTheDocument();
    expect(screen.getByTestId('agora-step-03')).toBeInTheDocument();
    expect(screen.getByTestId('agora-step-04')).toBeInTheDocument();
    expect(screen.getByTestId('agora-step-05')).toBeInTheDocument();

    expect(screen.getByText('$1,000.43')).toBeInTheDocument();
    expect(screen.getByText('35%')).toBeInTheDocument();
    expect(screen.getByText('5d 2h uptime')).toBeInTheDocument();

    const step01 = screen.getByTestId('agora-step-01');
    const snippetRow = step01.querySelector('.ag-step-snippet-row.has-tooltip');
    expect(snippetRow).not.toBeNull();
    expect(step01.querySelector('.ag-tooltip-trigger')).toBeNull();
    fireEvent.mouseEnter(snippetRow!);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    expect(screen.getByText(/Agent Output \(Full Transcript\)/i)).toBeInTheDocument();
  });

  it('filters agents in sidebar and switches selected agent', () => {
    renderAgora('dark');

    const filterInput = screen.getByLabelText('Filter agents');
    fireEvent.change(filterInput, { target: { value: 'ui-tests' } });
    fireEvent.click(screen.getByText(/claude-code · ui-tests/i));

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'claude-code · ui-tests',
    );
    expect(screen.getByText('$684.72')).toBeInTheDocument();
  });

  it('appends a new queued step when submitting a composer instruction', () => {
    renderAgora('dark');

    const input = screen.getByLabelText('Message agent or run command');
    fireEvent.change(input, { target: { value: 'Re-run mesh handshake check' } });
    fireEvent.click(screen.getByLabelText('Send message'));

    expect(screen.getByTestId('agora-step-06')).toBeInTheDocument();
    expect(screen.getByText('Re-run mesh handshake check')).toBeInTheDocument();
  });

  it('switches to Terminal, Files, and Changes tabs cleanly', () => {
    renderAgora('dark');

    // Terminal tab & interactive command
    fireEvent.click(screen.getByRole('tab', { name: 'Terminal' }));
    const termInput = screen.getByLabelText('Terminal command input');
    fireEvent.change(termInput, { target: { value: 'status' } });
    fireEvent.submit(termInput.closest('form')!);
    expect(screen.getByText(/Mesh healthy · 5 machines online/i)).toBeInTheDocument();

    // Files tab, selection & syntax highlighting
    fireEvent.click(screen.getByRole('tab', { name: 'Files' }));
    const tsFileView = screen.getByLabelText('Workspace files');
    expect(tsFileView.querySelectorAll('.ag-tok-keyword').length).toBeGreaterThan(0);
    expect(tsFileView.querySelectorAll('.ag-tok-type').length).toBeGreaterThan(0);
    expect(tsFileView.querySelectorAll('.ag-tok-string').length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: /truncgil\.config\.json/i }));
    expect(screen.getByText('"meshVersion"')).toBeInTheDocument();
    expect(screen.getByText('"2.4.0"')).toBeInTheDocument();
    expect(tsFileView.querySelectorAll('.ag-tok-prop').length).toBeGreaterThan(0);

    // Changes tab & staging / split view toggle
    fireEvent.click(screen.getByRole('tab', { name: 'Changes' }));
    expect(screen.getByText('4 files changed')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Split' }));
    fireEvent.click(screen.getByRole('button', { name: 'Stage all' }));
    expect(screen.getByText('4 staged')).toBeInTheDocument();
  });

  it('supports resizing left and right sidebars via pointer drag, keyboard, and double-click reset', () => {
    renderAgora('dark');

    const leftHandle = screen.getByRole('separator', { name: 'Resize left sidebar' });
    const rightHandle = screen.getByRole('separator', { name: 'Resize right telemetry panel' });

    expect(leftHandle).toHaveAttribute('aria-valuenow', '296');
    expect(rightHandle).toHaveAttribute('aria-valuenow', '288');

    // Keyboard resize
    fireEvent.keyDown(leftHandle, { key: 'ArrowRight' });
    expect(leftHandle).toHaveAttribute('aria-valuenow', '312');

    fireEvent.keyDown(rightHandle, { key: 'ArrowLeft', shiftKey: true });
    expect(rightHandle).toHaveAttribute('aria-valuenow', '320');

    // Double-click reset
    fireEvent.doubleClick(leftHandle);
    expect(leftHandle).toHaveAttribute('aria-valuenow', '296');

    fireEvent.doubleClick(rightHandle);
    expect(rightHandle).toHaveAttribute('aria-valuenow', '288');
  });

  it('toggles between Performance and Quality (Liquid Glass) render modes', () => {
    renderAgora('dark');

    const root = screen.getByTestId('agoragl-demo-root');
    fireEvent.click(screen.getByTestId('agentman-settings-btn'));
    const toggle = screen.getByTestId('agoragl-quality-toggle');
    const initialMode = root.getAttribute('data-render-mode');

    fireEvent.click(toggle);
    const toggledMode = initialMode === 'quality' ? 'performance' : 'quality';
    expect(root).toHaveAttribute('data-render-mode', toggledMode);
    if (toggledMode === 'quality') {
      expect(root.className).toContain('is-quality');
      expect(screen.getByTestId('agentman-glass-tabs')).toBeInTheDocument();
    } else {
      expect(root.className).not.toContain('is-quality');
      expect(screen.queryByTestId('agentman-glass-tabs')).toBeNull();
    }

    fireEvent.click(toggle);
    expect(root).toHaveAttribute('data-render-mode', initialMode);
  });

  it('opens AgoraGL-themed command palette on Cmd/Ctrl+K with demo-specific items', () => {
    renderAgora('dark');

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });

    const dialog = screen.getByRole('dialog', { name: 'AgentMan Command Palette' });
    expect(dialog).toBeInTheDocument();
    expect(dialog.className).toContain('ag-cmd-palette');
    expect(dialog.className).toContain('is-dark');

    const input = screen.getByPlaceholderText(
      'Search agents, tabs, shells, files, or commands...',
    );
    fireEvent.change(input, { target: { value: 'shell-2' } });
    fireEvent.click(screen.getByRole('option', { name: /shell-2 · truncgil-mesh/i }));

    expect(screen.getByRole('tab', { name: 'Terminal' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  it('shows real OS server names and adds a new machine via the Add Machine modal', () => {
    renderAgora('dark');

    expect(screen.getByText('Windows Server')).toBeInTheDocument();
    expect(screen.getAllByText('Ubuntu 24.04').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByLabelText('Agent breadcrumb')).toHaveTextContent('Ubuntu 24.04');
    expect(screen.getByText('macOS Studio')).toBeInTheDocument();
    expect(
      document.querySelector('svg[data-os-logo="ubuntu"]'),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Add machine' }));
    const dialog = screen.getByRole('dialog', { name: 'Add Machine' });
    expect(dialog).toBeInTheDocument();
    expect(dialog.querySelector('svg[data-os-logo="ubuntu"]')).toBeInTheDocument();
    expect(dialog.querySelector('svg[data-os-logo="windows"]')).toBeInTheDocument();
    expect(dialog.querySelector('svg[data-os-logo="macos"]')).toBeInTheDocument();
    expect(dialog.querySelector('svg[data-os-logo="linux"]')).toBeInTheDocument();
    expect(dialog.querySelector('svg[data-os-logo="docker"]')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('radio', { name: /Docker/i }));
    fireEvent.change(screen.getByLabelText('Machine Name'), {
      target: { value: 'Docker Prod-01' },
    });
    fireEvent.click(dialog.querySelector('button[type="submit"]')!);

    expect(screen.getAllByText('Docker Prod-01').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByLabelText('Agent breadcrumb')).toHaveTextContent('Docker Prod-01');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /claude-code · docker/i,
    );
  });

  it('removes legacy wrongstack/violet agent names and renders skill-icons in Files', () => {
    renderAgora('dark');

    expect(screen.queryByText(/wrongstack/i)).toBeNull();
    expect(screen.queryByText(/violet 305/i)).toBeNull();

    fireEvent.click(screen.getByRole('tab', { name: 'Files' }));
    const tsImg = screen
      .getByLabelText('Workspace files')
      .querySelector('img[data-skill-icon="src/mesh/syncRules.ts"]');
    expect(tsImg?.getAttribute('src')).toContain('LelouchFR/skill-icons');
    expect(tsImg?.getAttribute('src')).toContain('TypeScript.svg');
  });

  it('switches accent color and toggles background aurora inside Theme Settings popover', () => {
    renderAgora('dark');

    const root = screen.getByTestId('agoragl-demo-root');
    expect(root).toHaveAttribute('data-accent', 'blue');

    fireEvent.click(screen.getByTestId('agentman-settings-btn'));
    expect(screen.getByTestId('agentman-settings-popover')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('agentman-accent-violet'));
    expect(root).toHaveAttribute('data-accent', 'violet');

    fireEvent.click(screen.getByTestId('agentman-accent-emerald'));
    expect(root).toHaveAttribute('data-accent', 'emerald');

    fireEvent.click(screen.getByTestId('agentman-accent-rose'));
    expect(root).toHaveAttribute('data-accent', 'rose');

    const auroraToggle = screen.getByTestId('agentman-aurora-toggle');
    expect(root.className).not.toContain('no-aurora');
    fireEvent.click(auroraToggle);
    expect(root.className).toContain('no-aurora');
    fireEvent.click(auroraToggle);
    expect(root.className).not.toContain('no-aurora');

    expect(root).toHaveAttribute('data-font-scale', '100');
    fireEvent.click(screen.getByTestId('agentman-scale-inc'));
    expect(root).toHaveAttribute('data-font-scale', '125');
    fireEvent.click(screen.getByTestId('agentman-scale-dec'));
    fireEvent.click(screen.getByTestId('agentman-scale-dec'));
    expect(root).toHaveAttribute('data-font-scale', '75');
    fireEvent.click(screen.getByTestId('agentman-scale-reset'));
    expect(root).toHaveAttribute('data-font-scale', '100');
  });

  it('simulates sequential queue execution and completes pipeline stepper automatically', () => {
    vi.useFakeTimers();
    try {
      renderAgora('dark');

      const pipeline = screen.getByLabelText('Execution pipeline');
      expect(screen.getByTestId('agora-step-04')).toHaveTextContent(/Running/i);
      expect(screen.getByTestId('agora-step-05')).toHaveTextContent(/Queued/i);
      expect(pipeline).toHaveTextContent('Web Test (7s...)');
      expect(pipeline).toHaveTextContent('Compact (Pending)');

      act(() => {
        vi.advanceTimersByTime(3000);
      });

      expect(screen.getByTestId('agora-step-04')).toHaveTextContent(/Completed/i);
      expect(screen.getByTestId('agora-step-05')).toHaveTextContent(/Running/i);
      expect(pipeline).toHaveTextContent('Web Test (7s)');
      expect(pipeline).toHaveTextContent('Compact (Running...)');

      act(() => {
        vi.advanceTimersByTime(3000);
      });

      expect(screen.getByTestId('agora-step-05')).toHaveTextContent(/Completed/i);
      expect(pipeline).toHaveTextContent('Web Test (7s)');
      expect(pipeline).toHaveTextContent('Compact (Done)');
      expect(pipeline.querySelectorAll('.ag-pipe-stage.is-done')).toHaveLength(5);

      // Restart replays cleanly from step 01
      fireEvent.click(screen.getByRole('button', { name: /Restart/i }));
      expect(screen.getByTestId('agora-step-01')).toHaveTextContent(/Running/i);
      expect(screen.getByTestId('agora-step-02')).toHaveTextContent(/Queued/i);
      expect(screen.getByTestId('agora-step-05')).toHaveTextContent(/Queued/i);

      act(() => {
        vi.advanceTimersByTime(3000);
      });

      expect(screen.getByTestId('agora-step-01')).toHaveTextContent(/Completed/i);
      expect(screen.getByTestId('agora-step-02')).toHaveTextContent(/Running/i);
    } finally {
      vi.useRealTimers();
    }
  });
});
