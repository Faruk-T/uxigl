// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { HavenDeskGLDemo } from '../../src/features/demos/HavenDeskGLDemo';

describe('HavenDeskGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  function renderHavenDesk(mode: 'light' | 'dark' = 'light') {
    const onNavigate = vi.fn();
    const utils = render(
      <ThemeProvider initialPreferences={{ mode }}>
        <ToastProvider>
          <HavenDeskGLDemo onNavigate={onNavigate} />
        </ToastProvider>
      </ThemeProvider>
    );
    return { ...utils, onNavigate };
  }

  it('renders Overview KPIs, Revenue Overview, Occupancy Rate, Recent Work Orders, and Right Rail', () => {
    renderHavenDesk('light');

    expect(screen.getByTestId('havendesk-demo')).toBeDefined();
    expect(screen.getByText('HavenDesk')).toBeDefined();
    expect(screen.getByText('Total Buildings')).toBeDefined();
    expect(screen.getByText('Total Residents')).toBeDefined();
    expect(screen.getByText('Open Work Orders')).toBeDefined();
    expect(screen.getByText('Total Revenue')).toBeDefined();
    expect(screen.getByText('Revenue Overview')).toBeDefined();
    expect(screen.getByText('Occupancy Rate')).toBeDefined();
    expect(screen.getByText('87%')).toBeDefined();
    expect(screen.getByText('Recent Work Orders')).toBeDefined();
    expect(screen.getByText('AC not cooling')).toBeDefined();
    expect(screen.getByText('Need Attention')).toBeDefined();
    expect(screen.getByText('Review Request')).toBeDefined();
    expect(screen.getByText('Recent Activity')).toBeDefined();
  });

  it('updates KPIs and occupancy rate when changing date range', () => {
    renderHavenDesk('light');

    const rangeSelect = screen.getByLabelText('Select date range');
    fireEvent.change(rangeSelect, { target: { value: '90d' } });

    expect(screen.getByText('91%')).toBeDefined();
    expect(screen.getAllByText('$71,420').length).toBeGreaterThanOrEqual(1);
  });

  it('filters work orders via search and cycles status on row click', () => {
    renderHavenDesk('light');

    const searchInput = screen.getByLabelText('Search work orders and buildings');
    fireEvent.change(searchInput, { target: { value: 'Elevator' } });

    expect(screen.getByText('Elevator issue')).toBeDefined();
    expect(screen.queryByText('Leaking tap')).toBeNull();

    fireEvent.click(screen.getByText('Elevator issue'));
    expect(screen.getByText('Completed')).toBeDefined();
  });

  it('applies dark mode class and navigates back to landing on brand click', () => {
    const { onNavigate } = renderHavenDesk('dark');

    expect(screen.getByTestId('havendesk-demo').className).toContain('hdesk-root--dark');

    fireEvent.click(screen.getByRole('button', { name: /HavenDesk home/i }));
    expect(onNavigate).toHaveBeenCalledWith('landing', 'home');
  });
});
