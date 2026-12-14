// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { ProjectProGLDemo, TurkeyFlag } from '../../src/features/demos/ProjectProGLDemo';
import { RouteService } from '../../src/core/services/RouteService';
import { WORKSPACE_SHELL_CATALOG } from '../../src/core/tokens/workspaceShellPresets';

afterEach(cleanup);

describe('ProjectProGLDemo', () => {
  it('renders the Turkish flag and no US flag', () => {
    render(
      <ToastProvider>
        <ProjectProGLDemo />
      </ToastProvider>,
    );
    expect(screen.getAllByTestId('tr-flag').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('T\u00fcrkiye')).toBeTruthy();
    expect(screen.queryByText(/United States/i)).toBeNull();
  });

  it('draws the flag with red field, white crescent and star', () => {
    const { container } = render(<TurkeyFlag />);
    expect(container.querySelector('rect')?.getAttribute('fill')).toBe('#E30A17');
    expect(container.querySelectorAll('circle').length).toBe(2);
    expect(container.querySelector('polygon')?.getAttribute('points')?.split(' ').length).toBe(10);
  });

  it('is registered in routes and shell catalog', () => {
    expect(RouteService.buildPath('demo-projectpro')).toBe('/demos/projectpro');
    expect(WORKSPACE_SHELL_CATALOG.some((s) => s.id === 'projectprogl')).toBe(true);
  });
});



import { readFileSync } from 'node:fs';
describe('ProjectProGLDemo theming', () => {
  it('has no hardcoded accent colors outside var(--uxu-primary) fallbacks', () => {
    const src = readFileSync('src/features/demos/ProjectProGLDemo.tsx', 'utf8').replace(/var\(--uxu-primary, #6c4cf5\)/g, '');
    expect(src).not.toMatch(/#6c4cf5|#8b6bff|#2a1f6b/i);
  });
});

import { AdlumeGLDemo } from '../../src/features/demos/AdlumeGLDemo';
import { fireEvent } from '@testing-library/react';
describe('AdlumeGLDemo', () => {
  it('renders and reacts to interactions', () => {
    render(<ToastProvider><AdlumeGLDemo /></ToastProvider>);
    expect(screen.getByText('Market Share')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Q2 2025 -48K'));
    expect(screen.getByText('Total Revenue')).toBeTruthy();
    fireEvent.click(screen.getByText('Q4 Campaign Sync').parentElement!.querySelector('button')!);
    expect(screen.getByText(/Joined/)).toBeTruthy();
    expect(RouteService.buildPath('demo-adlume')).toBe('/demos/adlume');
  });
  it('has no hardcoded purple accents', () => {
    const src = readFileSync('src/features/demos/AdlumeGLDemo.tsx', 'utf8').replace(/var\(--uxu-[a-z-]+, #[0-9a-f]{6}\)/gi, '');
    expect(src).not.toMatch(/#5b2d8e|#6c4cf5|#8b6bff/i);
  });
});
