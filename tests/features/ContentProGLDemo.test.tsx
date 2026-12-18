// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { ContentProGLDemo } from '../../src/features/demos/ContentProGLDemo';

describe('ContentProGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  function renderContentPro(mode: 'light' | 'dark' = 'light') {
    const onNavigate = vi.fn();
    const utils = render(
      <ThemeProvider initialPreferences={{ mode }}>
        <ToastProvider>
          <ContentProGLDemo onNavigate={onNavigate} />
        </ToastProvider>
      </ThemeProvider>
    );
    return { ...utils, onNavigate };
  }

  it('renders ContentPro workspace, post grid, and open Create new template modal', () => {
    renderContentPro('light');

    expect(screen.getByTestId('contentpro-demo')).toBeDefined();
    expect(screen.getByTestId('contentpro-template-modal')).toBeDefined();
    expect(screen.getByText('Founder Letter')).toBeDefined();
    expect(screen.getByText('Black Friday hero')).toBeDefined();
    expect(screen.getByText('Newsletter')).toBeDefined();
  });

  it('filters templates by category, selects a template, and creates a new draft post', () => {
    renderContentPro('light');

    fireEvent.click(screen.getByRole('button', { name: 'Marketing' }));
    expect(screen.getByText('Product Launch')).toBeDefined();
    expect(screen.queryByText('Plain Text')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Product Launch' }));
    fireEvent.click(screen.getByRole('button', { name: /Use template/i }));

    expect(screen.queryByTestId('contentpro-template-modal')).toBeNull();
    expect(screen.getByText('Product Launch Draft')).toBeDefined();
  });

  it('filters posts by search query and status selector', () => {
    renderContentPro('light');

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByTestId('contentpro-template-modal')).toBeNull();

    const searchInput = screen.getByLabelText('Search posts');
    fireEvent.change(searchInput, { target: { value: 'Cast Iron' } });
    expect(screen.getByText('Cast Iron care 101')).toBeDefined();
    expect(screen.queryByText('Founder Letter')).toBeNull();
  });

  it('applies dark mode class and navigates back to landing on brand click', () => {
    const { onNavigate } = renderContentPro('dark');

    expect(screen.getByTestId('contentpro-demo').className).toContain('cpro-root--dark');

    fireEvent.click(screen.getByRole('button', { name: /ContentPro/i }));
    expect(onNavigate).toHaveBeenCalledWith('landing', 'home');
  });
});
