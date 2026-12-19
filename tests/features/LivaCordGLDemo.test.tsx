// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { LivaCordGLDemo } from '../../src/features/demos/LivaCordGLDemo';
import { RouteService } from '../../src/core/services/RouteService';

describe('LivaCordGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  function renderLivaCord(mode: 'light' | 'dark' = 'dark') {
    return render(
      <ThemeProvider initialPreferences={{ mode }}>
        <ToastProvider>
          <LivaCordGLDemo />
        </ToastProvider>
      </ThemeProvider>
    );
  }

  it('renders landing sections in Turkish by default with dark theme attribute', () => {
    renderLivaCord('dark');

    const root = screen.getByTestId('livacord-demo');
    expect(root.getAttribute('data-lc-theme')).toBe('dark');
    expect(screen.getAllByAltText('Livacord').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('button', { name: /Switch language to EN/i })).toBeDefined();
  });

  it('switches locale from TR to EN interactively', () => {
    renderLivaCord('light');

    const root = screen.getByTestId('livacord-demo');
    expect(root.getAttribute('data-lc-theme')).toBe('light');

    fireEvent.click(screen.getByRole('button', { name: /Switch language to EN/i }));
    expect(screen.getByRole('button', { name: /Switch language to TR/i })).toBeDefined();
  });

  it('resolves /demos/livacord route cleanly', () => {
    expect(RouteService.parsePath('/demos/livacord')).toEqual({
      sectionId: 'demo-livacord',
      subItemId: 'livacord',
      path: '/demos/livacord',
    });
    expect(RouteService.buildPath('demo-livacord', 'livacord')).toBe('/demos/livacord');
  });
});
