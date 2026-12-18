// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { HaldenGLDemo } from '../../src/features/demos/HaldenGLDemo';
import { RouteService } from '../../src/core/services/RouteService';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

const renderDemo = (mode: 'light' | 'dark' = 'light') =>
  render(
    <ThemeProvider initialPreferences={{ mode }}>
      <ToastProvider>
        <HaldenGLDemo />
      </ToastProvider>
    </ThemeProvider>
  );

describe('HaldenGLDemo', () => {
  it('renders Halden fairness dashboard sections without Theme Studio controls', () => {
    renderDemo('light');

    expect(screen.getByText('Halden')).toBeTruthy();
    expect(screen.getByText('Fairness score, 12 weeks')).toBeTruthy();
    expect(screen.getByText('Nights on call')).toBeTruthy();
    expect(screen.getAllByText('Night pages, week 46').length).toBe(2);
    expect(screen.getByText('Suggested swap')).toBeTruthy();
    expect(screen.getByText('Saturday night: Marta to Lin')).toBeTruthy();
    expect(screen.queryByText(/Theme Studio|Tema Stüdyosu/i)).toBeNull();
  });

  it('applies and undoes the suggested swap, updating fairness score from 0.96 to 0.98', () => {
    renderDemo('light');

    expect(screen.getAllByText('0.96').length).toBeGreaterThanOrEqual(2);

    fireEvent.click(screen.getByRole('button', { name: 'Apply swap' }));
    expect(screen.getAllByText('0.98').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('button', { name: 'Swap applied · Undo' })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Swap applied · Undo' }));
    expect(screen.getAllByText('0.96').length).toBeGreaterThanOrEqual(2);
  });

  it('filters night pages via sidebar search input', () => {
    renderDemo('light');

    const search = screen.getByLabelText('Search alerts and engineers');
    fireEvent.change(search, { target: { value: 'postgres-main' } });

    expect(screen.getByText('Disk at 92% on db-3')).toBeTruthy();
    expect(screen.queryByText('p95 latency over 2s')).toBeNull();
  });

  it('applies dark mode class when ThemeProvider is in dark mode', () => {
    renderDemo('dark');
    expect(screen.getByTestId('halden-demo').className).toContain('halden-root--dark');
  });

  it('registers /demos/halden in RouteService', () => {
    expect(RouteService.buildPath('demo-halden')).toBe('/demos/halden');
    expect(RouteService.parsePath('/demos/halden')).toEqual({
      sectionId: 'demo-halden',
      subItemId: 'halden',
      path: '/demos/halden',
    });
  });
});
