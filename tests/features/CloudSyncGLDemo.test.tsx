// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { CloudSyncGLDemo } from '../../src/features/demos/CloudSyncGLDemo';
import { RouteService } from '../../src/core/services/RouteService';

describe('CloudSyncGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  function renderCloudSync(mode: 'light' | 'dark' = 'light') {
    return render(
      <ThemeProvider initialPreferences={{ mode }}>
        <ToastProvider>
          <CloudSyncGLDemo />
        </ToastProvider>
      </ThemeProvider>
    );
  }

  it('renders core CloudSync SaaS sections with light theme attribute', () => {
    renderCloudSync('light');

    const root = screen.getByTestId('cloudsync-demo');
    expect(root.getAttribute('data-cs-theme')).toBe('light');
    expect(screen.getByText(/Your Data, Always in Sync/i)).toBeDefined();
    expect(screen.getByText(/Built for Teams/i)).toBeDefined();
    expect(screen.getByText(/Powerful Features for Modern Workflows/i)).toBeDefined();
    expect(screen.getByText(/Work Smarter with CloudSync/i)).toBeDefined();
  });

  it('opens feature detail modal and handles newsletter subscription in dark mode', () => {
    renderCloudSync('dark');

    const root = screen.getByTestId('cloudsync-demo');
    expect(root.getAttribute('data-cs-theme')).toBe('dark');

    const learnButtons = screen.getAllByRole('button', { name: /Learn more/i });
    fireEvent.click(learnButtons[0]);
    expect(screen.getByRole('dialog')).toBeDefined();
    expect(screen.getByText(/Block-level delta sync/i)).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: /Close modal/i }));
    expect(screen.queryByRole('dialog')).toBeNull();

    const emailInput = screen.getByLabelText('Newsletter email');
    fireEvent.change(emailInput, { target: { value: 'team@cloudsync.io' } });
    fireEvent.click(screen.getByRole('button', { name: /Subscribe to newsletter/i }));
    expect(screen.getByText(/Subscribed! Check your inbox/i)).toBeDefined();
  });

  it('resolves /demos/cloudsync route cleanly', () => {
    expect(RouteService.parsePath('/demos/cloudsync')).toEqual({
      sectionId: 'demo-cloudsync',
      subItemId: 'cloudsync',
      path: '/demos/cloudsync',
    });
    expect(RouteService.buildPath('demo-cloudsync', 'cloudsync')).toBe('/demos/cloudsync');
  });
});
