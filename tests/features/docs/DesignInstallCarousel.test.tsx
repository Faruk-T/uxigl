// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../../src/providers/ThemeProvider';
import { ToastProvider } from '../../../src/providers/ToastProvider';
import { DesignInstallCarousel } from '../../../src/features/docs/sections/getting-started/DesignInstallCarousel';

function renderCarousel(mode: 'dark' | 'light' = 'dark', isTR = true) {
  return render(
    <ThemeProvider defaultMode={mode}>
      <ToastProvider>
        <DesignInstallCarousel isTR={isTR} />
      </ToastProvider>
    </ThemeProvider>,
  );
}

describe('DesignInstallCarousel', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders all 20 showcase designs with TR labels and Dark screenshots in dark mode', () => {
    renderCarousel('dark', true);

    expect(screen.getByText('Tasarıma Göre Parametreli Kurulum Seçici')).toBeInTheDocument();
    expect(screen.getByText('Koyu Önizleme')).toBeInTheDocument();

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(20);

    const previewImg = screen.getByAltText(/LivaCord — Dark Preview/i) as HTMLImageElement;
    expect(previewImg.getAttribute('src')).toBe('/demos/livacord-dark.jpg');
  });

  it('switches screenshots to Light previews and supports EN i18n', () => {
    renderCarousel('light', false);

    expect(screen.getByText('Design-Driven Parameterized Install Picker')).toBeInTheDocument();
    expect(screen.getByText('Light Preview')).toBeInTheDocument();

    const previewImg = screen.getByAltText(/LivaCord — Light Preview/i) as HTMLImageElement;
    expect(previewImg.getAttribute('src')).toBe('/demos/livacord-light.jpg');
  });

  it('updates CLI command and subpath snippet when selecting another design and package manager', () => {
    renderCarousel('dark', true);

    fireEvent.click(screen.getByRole('option', { name: /OSGL/i }));
    expect(screen.getByText(/OSGL — NPM CLI/i)).toBeInTheDocument();
    expect(screen.getByText(/src\/App\.tsx \(truncgil-uxigl\/osgl\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'pnpm' }));
    expect(screen.getByText(/OSGL — PNPM CLI/i)).toBeInTheDocument();
  });

  it('filters designs by category tab', () => {
    renderCarousel('dark', true);

    fireEvent.click(screen.getByRole('tab', { name: 'Landing & İletişim' }));
    const filteredOptions = screen.getAllByRole('option');
    expect(filteredOptions).toHaveLength(3);
  });
});
