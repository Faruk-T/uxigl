// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { NuvestaGLDemo } from '../../src/features/demos/NuvestaGLDemo';
import { RouteService } from '../../src/core/services/RouteService';

function renderNuvesta(mode: 'light' | 'dark' = 'light') {
  return render(
    <ThemeProvider initialPreferences={{ mode }}>
      <ToastProvider>
        <NuvestaGLDemo />
      </ToastProvider>
    </ThemeProvider>
  );
}

describe('NuvestaGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('registers the /demos/nuvesta route in RouteService', () => {
    expect(RouteService.buildPath('demo-nuvesta', 'nuvesta')).toBe('/demos/nuvesta');
    expect(RouteService.parsePath('/demos/nuvesta')).toEqual({
      sectionId: 'demo-nuvesta',
      subItemId: 'nuvesta',
      path: '/demos/nuvesta',
    });
  });

  it('renders featured residence, grid cards, and inspector panel', () => {
    renderNuvesta('light');

    expect(screen.getByTestId('nuvesta-demo-root')).toBeInTheDocument();
    expect(screen.getByText('Curated Residences')).toBeInTheDocument();
    expect(screen.getAllByText('Midnight Ridge Villa').length).toBeGreaterThan(0);
    expect(screen.getByText('Dream House Realty')).toBeInTheDocument();
    expect(screen.getByText('Skyline Atrium Loft')).toBeInTheDocument();
  });

  it('updates right inspector when selecting another property card', () => {
    renderNuvesta('light');

    fireEvent.click(screen.getByText('Skyline Atrium Loft'));
    expect(screen.getAllByText('Tribeca, NY').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/2[.,]050 sqft/).length).toBeGreaterThanOrEqual(1);
  });

  it('filters listings via search query and switches detail tabs', () => {
    renderNuvesta('light');

    const search = screen.getByLabelText('Search residences');
    fireEvent.change(search, { target: { value: 'Lalaland' } });
    expect(screen.getByText(/Showing 1 of/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Reviews' }));
    expect(screen.getByText('Marcus Lee')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'About' }));
    expect(screen.getByText(/Neighborhood & Sustainability/i)).toBeInTheDocument();
  });

  it('toggles dark mode class when ThemeProvider mode is dark', () => {
    renderNuvesta('dark');
    expect(screen.getByTestId('nuvesta-demo-root').className).toContain('is-dark');
  });

  it('toggles favorites and filters by Favorites mode', () => {
    renderNuvesta('light');

    fireEvent.click(screen.getByRole('button', { name: /Save Atop Langit Homes/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Favorites\b/i }));
    expect(screen.getAllByText('Atop Langit Homes').length).toBeGreaterThanOrEqual(1);
  });
});
