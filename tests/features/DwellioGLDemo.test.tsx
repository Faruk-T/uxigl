// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { DwellioGLDemo } from '../../src/features/demos/DwellioGLDemo';
import { RouteService } from '../../src/core/services/RouteService';

describe('DwellioGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  function renderDwellio(mode: 'light' | 'dark' = 'light') {
    return render(
      <ThemeProvider initialPreferences={{ mode }}>
        <ToastProvider>
          <DwellioGLDemo />
        </ToastProvider>
      </ThemeProvider>
    );
  }

  it('renders core Dwellio landing sections with light theme attribute', () => {
    renderDwellio('light');

    const root = screen.getByTestId('dwellio-demo');
    expect(root.getAttribute('data-dw-theme')).toBe('light');
    expect(screen.getByText(/Find Your Perfect Home/i)).toBeDefined();
    expect(screen.getByText(/Our Key Features/i)).toBeDefined();
    expect(screen.getByText(/Our Popular Residences/i)).toBeDefined();
    expect(screen.getByText(/What Our Clients Say/i)).toBeDefined();
    expect(screen.getByText(/Frequently Asked Questions/i)).toBeDefined();
  });

  it('filters residences by location and opens property detail modal', () => {
    renderDwellio('dark');

    const root = screen.getByTestId('dwellio-demo');
    expect(root.getAttribute('data-dw-theme')).toBe('dark');

    const searchInput = screen.getByLabelText('Search location');
    fireEvent.change(searchInput, { target: { value: 'Ikoyi' } });

    expect(screen.getByText('Elegant Family Home')).toBeDefined();
    expect(screen.queryByText('Modern Luxury Villa')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /View Details/i }));
    expect(screen.getByRole('dialog')).toBeDefined();
    expect(screen.getByText(/Schedule Private Tour/i)).toBeDefined();
  });

  it('toggles favorites and FAQ accordion items interactively', () => {
    renderDwellio('light');

    const favButton = screen.getByRole('button', {
      name: /Save Modern Luxury Villa to favorites/i,
    });
    fireEvent.click(favButton);
    expect(favButton.getAttribute('aria-pressed')).toBe('true');

    const faqTrigger = screen.getByRole('button', {
      name: /Can I schedule a property tour online\?/i,
    });
    fireEvent.click(faqTrigger);
    expect(faqTrigger.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText(/live 4K video tour/i)).toBeDefined();
  });

  it('resolves /demos/dwellio route cleanly', () => {
    expect(RouteService.parsePath('/demos/dwellio')).toEqual({
      sectionId: 'demo-dwellio',
      subItemId: 'dwellio',
      path: '/demos/dwellio',
    });
    expect(RouteService.buildPath('demo-dwellio', 'dwellio')).toBe('/demos/dwellio');
  });
});
