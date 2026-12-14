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
