// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { DriveProGLDemo } from '../../src/features/demos/DriveProGLDemo';
import { RouteService } from '../../src/core/services/RouteService';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

const renderDemo = (mode: 'light' | 'dark' = 'light') =>
  render(
    <ThemeProvider initialPreferences={{ mode }}>
      <ToastProvider>
        <DriveProGLDemo />
      </ToastProvider>
    </ThemeProvider>
  );

describe('DriveProGLDemo', () => {
  it('renders DrivePro dashboard with real PNG car hero and no Theme Studio control', () => {
    renderDemo('light');

    expect(screen.getByText('DrivePro')).toBeTruthy();
    expect(screen.getByText('Total Rentals')).toBeTruthy();
    expect(screen.getByText('1,240')).toBeTruthy();
    expect(screen.getByText('Active Bookings')).toBeTruthy();
    expect(screen.getByText('$48,720')).toBeTruthy();
    expect(screen.getByText('Fleet Overview')).toBeTruthy();
    expect(screen.getByText('AI Assistant')).toBeTruthy();
    expect(screen.getByText('Rental Batches')).toBeTruthy();
    expect(screen.getByText('Upcoming Bookings')).toBeTruthy();

    const heroImg = screen.getByTestId('drivepro-hero-car-img') as HTMLImageElement;
    expect(heroImg.getAttribute('src')).toBe('/demos/drivepro/toyota-camry-2024.png');

    expect(screen.queryByText(/Theme Studio|Tema Stüdyosu/i)).toBeNull();
  });

  it('switches hero vehicle PNG when clicking an upcoming booking or timeline month', () => {
    renderDemo('light');

    const heroImg = screen.getByTestId('drivepro-hero-car-img') as HTMLImageElement;

    fireEvent.click(screen.getByText('BMW 320i 2024'));
    expect(heroImg.getAttribute('src')).toBe('/demos/drivepro/bmw-320i-2024.png');
    expect(screen.getByText('$185')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Apr' }));
    expect(heroImg.getAttribute('src')).toBe('/demos/drivepro/honda-accord-2024.png');
  });

  it('responds to AI Assistant quick actions and custom prompts', () => {
    renderDemo('light');

    fireEvent.click(screen.getByRole('button', { name: 'Check revenue' }));
    expect(screen.getByRole('status').textContent).toContain('$48,720');

    const input = screen.getByLabelText('Ask DrivePro AI Assistant');
    fireEvent.change(input, { target: { value: 'Show fleet utilization' } });
    fireEvent.submit(input.closest('form')!);
    expect(screen.getByRole('status').textContent).toContain('Show fleet utilization');
  });

  it('filters bookings and rental batches via top search input', () => {
    renderDemo('light');

    const search = screen.getByLabelText('Search cars, bookings');
    fireEvent.change(search, { target: { value: 'Honda' } });

    expect(screen.getByText('Honda Accord 2024')).toBeTruthy();
    expect(screen.queryByText('BMW 320i 2024')).toBeNull();
  });

  it('applies dark mode class when ThemeProvider is in dark mode', () => {
    renderDemo('dark');
    expect(screen.getByTestId('drivepro-demo').className).toContain('drivepro-root--dark');
  });

  it('registers /demos/drivepro in RouteService', () => {
    expect(RouteService.buildPath('demo-drivepro')).toBe('/demos/drivepro');
    expect(RouteService.parsePath('/demos/drivepro')).toEqual({
      sectionId: 'demo-drivepro',
      subItemId: 'drivepro',
      path: '/demos/drivepro',
    });
  });
});
