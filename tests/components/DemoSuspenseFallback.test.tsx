// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { DemoSuspenseFallback } from '../../src/components/feedback/DemoSuspenseFallback';

describe('DemoSuspenseFallback', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('adapts background and tokens to light mode', () => {
    render(
      <ThemeProvider initialPreferences={{ mode: 'light' }}>
        <DemoSuspenseFallback label="Skillora yükleniyor…" />
      </ThemeProvider>,
    );

    const status = screen.getByRole('status');
    expect(status.getAttribute('data-theme-mode')).toBe('light');
    expect(status.style.backgroundColor).toContain('--uxu-bg-canvas');
    expect(status.style.backgroundColor).toContain('#f8fafc');
    expect(screen.getByText('Skillora yükleniyor…')).toBeDefined();
  });

  it('adapts background and tokens to dark mode', () => {
    render(
      <ThemeProvider initialPreferences={{ mode: 'dark' }}>
        <DemoSuspenseFallback />
      </ThemeProvider>,
    );

    const status = screen.getByRole('status');
    expect(status.getAttribute('data-theme-mode')).toBe('dark');
    expect(status.style.backgroundColor).toContain('--uxu-bg-canvas');
    expect(status.style.backgroundColor).toContain('#0b0f17');
  });
});
