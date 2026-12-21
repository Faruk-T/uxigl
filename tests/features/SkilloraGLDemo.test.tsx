// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { SkilloraGLDemo } from '../../src/features/demos/SkilloraGLDemo';
import { RouteService } from '../../src/core/services/RouteService';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

const renderDemo = (mode: 'light' | 'dark' = 'light') =>
  render(
    <ThemeProvider initialPreferences={{ mode }}>
      <ToastProvider>
        <SkilloraGLDemo />
      </ToastProvider>
    </ThemeProvider>
  );

describe('SkilloraGLDemo', () => {
  it('renders core Skillora dashboard sections', () => {
    renderDemo('light');

    expect(screen.getByText('Skillora')).toBeTruthy();
    expect(screen.getByText(/What will you/i)).toBeTruthy();
    expect(screen.getByText('CURRICULUM INDEX')).toBeTruthy();
    expect(screen.getByText('Skill Telemetry')).toBeTruthy();
    expect(screen.getByText('My Assignments')).toBeTruthy();
    expect(screen.getByText('April 2026')).toBeTruthy();
    expect(screen.getAllByText('Notifications').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Help Center')).toBeTruthy();
  });

  it('updates spotlight track when selecting an item from Curriculum Index', () => {
    renderDemo('light');

    const option = screen.getByRole('option', { name: /Graphic Design/i });
    fireEvent.click(option);

    expect(screen.getByText('Track 02 · 8 lessons')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Resume Graphic Design' })).toBeTruthy();
  });

  it('toggles active sprint checklist items and recalculates progress', () => {
    renderDemo('light');

    expect(screen.getByText('67% · 2 of 3 complete')).toBeTruthy();
    const lastTask = screen.getByRole('checkbox', { name: /Export final SVG kit/i });
    fireEvent.click(lastTask);

    expect(screen.getByText('100% · 3 of 3 complete')).toBeTruthy();
  });

  it('filters assignments by search query and score filter', () => {
    renderDemo('light');

    fireEvent.click(screen.getByRole('button', { name: 'Filter' }));
    expect(screen.queryByText('Marker Research Test')).toBeNull();
    expect(screen.getByText('Graphic Test')).toBeTruthy();

    const search = screen.getByLabelText('Search courses and assignments');
    fireEvent.change(search, { target: { value: 'Prototyping' } });
    expect(screen.getByText('UI Prototyping Lab')).toBeTruthy();
    expect(screen.queryByText('Graphic Test')).toBeNull();
  });

  it('supports RSVP actions, notification clearing, and dark mode class', () => {
    renderDemo('dark');

    expect(screen.getByTestId('skillora-demo').className).toContain('skillora-root--dark');

    fireEvent.click(screen.getByRole('button', { name: 'Accept' }));
    expect(screen.getByText('Accepted')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByText('You are all caught up.')).toBeTruthy();
  });

  it('registers /demos/skillora in RouteService', () => {
    expect(RouteService.buildPath('demo-skillora')).toBe('/demos/skillora');
    expect(RouteService.parsePath('/demos/skillora')).toEqual({
      sectionId: 'demo-skillora',
      subItemId: 'skillora',
      path: '/demos/skillora',
    });
  });
});
