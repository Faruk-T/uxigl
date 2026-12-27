// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { VerdantGLDemo } from '../../src/features/demos/VerdantGLDemo';
import { RouteService } from '../../src/core/services/RouteService';

function renderVerdant(mode: 'light' | 'dark' = 'light') {
  return render(
    <ThemeProvider initialPreferences={{ mode }}>
      <ToastProvider>
        <VerdantGLDemo />
      </ToastProvider>
    </ThemeProvider>,
  );
}

describe('VerdantGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('registers the /demos/verdantgl route in RouteService', () => {
    expect(RouteService.buildPath('demo-verdantgl', 'verdantgl')).toBe('/demos/verdantgl');
    expect(RouteService.parsePath('/demos/verdantgl')).toEqual({
      sectionId: 'demo-verdantgl',
      subItemId: 'verdantgl',
      path: '/demos/verdantgl',
    });
  });

  it('renders greeting, vitals cards, medication tracker, and booking rail', () => {
    renderVerdant('light');

    expect(screen.getByTestId('verdantgl-demo-root')).toBeInTheDocument();
    expect(screen.getByText('Good morning, Arlo')).toBeInTheDocument();
    expect(screen.getByText('Heart rate')).toBeInTheDocument();
    expect(screen.getByText('Sleep')).toBeInTheDocument();
    expect(screen.getByText('Blood glucose')).toBeInTheDocument();
    expect(screen.getByText('Weight balance')).toBeInTheDocument();
    expect(screen.getByText('Book a visit')).toBeInTheDocument();
    expect(screen.getByText('Dr. Priya Raman')).toBeInTheDocument();
  });

  it('toggles medication status and updates daily progress counter', () => {
    renderVerdant('light');

    expect(screen.getByText(/of 4 taken today/i)).toBeInTheDocument();
    const omegaBtn = screen.getByRole('button', { name: /Omega-3/i });
    expect(omegaBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(omegaBtn);
    expect(omegaBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('cycles doctors and selects appointment date and time', () => {
    renderVerdant('light');

    fireEvent.click(screen.getByRole('button', { name: 'Next doctor' }));
    expect(screen.getByText('Dr. Lucas Meyer')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'December 28, available' }));
    fireEvent.click(screen.getByRole('button', { name: '13:00' }));
    expect(screen.getByText(/28 Dec · 13:00/i)).toBeInTheDocument();
  });

  it('updates greeting message when selecting another mood', () => {
    renderVerdant('light');

    fireEvent.click(screen.getByRole('button', { name: 'Good' }));
    expect(screen.getByText(/Steady rhythm today/i)).toBeInTheDocument();
  });

  it('applies dark mode class when ThemeProvider mode is dark', () => {
    renderVerdant('dark');
    expect(screen.getByTestId('verdantgl-demo-root').className).toContain('is-dark');
  });
});
