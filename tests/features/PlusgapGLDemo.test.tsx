// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { PlusgapGLDemo } from '../../src/features/demos/PlusgapGLDemo';

describe('PlusgapGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  function renderPlusgap(mode: 'light' | 'dark' = 'light') {
    const onNavigate = vi.fn();
    const utils = render(
      <ThemeProvider initialPreferences={{ mode }}>
        <ToastProvider>
          <PlusgapGLDemo onNavigate={onNavigate} />
        </ToastProvider>
      </ThemeProvider>
    );
    return { ...utils, onNavigate };
  }

  it('renders Plusgap aid office dashboard sections, KPIs, deadlines, and retention cards', () => {
    renderPlusgap('light');

    expect(screen.getByTestId('plusgap-demo')).toBeDefined();
    expect(screen.getByText('Good morning, David!')).toBeDefined();
    expect(screen.getByText('1,140')).toBeDefined();
    expect(screen.getByText('$7.9M')).toBeDefined();
    expect(screen.getByText('92%')).toBeDefined();
    expect(screen.getByText('Scholarship decisions')).toBeDefined();
    expect(screen.getByText('Isaiah Thorne')).toBeDefined();
    expect(screen.getByText('83%')).toBeDefined();
    expect(screen.getByText('16.4%')).toBeDefined();
  });

  it('switches aid cycle term and updates KPIs and plans overview', () => {
    renderPlusgap('light');

    const termSelect = screen.getByLabelText('Select aid cycle term');
    fireEvent.change(termSelect, { target: { value: 'spring-2027' } });

    expect(screen.getByText('1,028')).toBeDefined();
    expect(screen.getByText('$6.8M')).toBeDefined();
    expect(screen.getByText('95%')).toBeDefined();
    expect(screen.getByText('Aid office · Spring 2027')).toBeDefined();
  });

  it('filters counseling board students by search query and expands hidden items', () => {
    renderPlusgap('light');

    expect(screen.queryByText('Nadia Benali')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: '+ 2 more' }));
    expect(screen.getByText('Nadia Benali')).toBeDefined();

    const searchInput = screen.getByLabelText('Search students or families');
    fireEvent.change(searchInput, { target: { value: 'Zora' } });
    expect(screen.getByText('Zora Pettitway')).toBeDefined();
    expect(screen.queryByText('Isaiah Thorne')).toBeNull();
  });

  it('applies dark theme root class and navigates back to landing on brand click', () => {
    const { onNavigate } = renderPlusgap('dark');

    expect(screen.getByTestId('plusgap-demo').className).toContain('plusgap-root--dark');

    fireEvent.click(screen.getByRole('button', { name: /Plusgap/i }));
    expect(onNavigate).toHaveBeenCalledWith('landing', 'home');
  });
});
