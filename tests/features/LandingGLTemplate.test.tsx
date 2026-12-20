// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { LandingGLTemplate } from '../../src/features/landing-template';

describe('LandingGLTemplate', () => {
  it('renders default hero, metrics, features, pricing, and FAQ sections', () => {
    render(
      <ThemeProvider defaultMode="dark">
        <LandingGLTemplate />
      </ThemeProvider>,
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Yüksek Performanslı Ürünler İçin Modern Landing Sayfası/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('99.98%')).toBeInTheDocument();
    expect(screen.getByText('Modüler Alt Paket Mimarisi')).toBeInTheDocument();
    expect(screen.getByText('Profesyonel')).toBeInTheDocument();
    expect(
      screen.getByText(/Sadece Landing Page için tüm demoları indirmem gerekiyor mu/i),
    ).toBeInTheDocument();
  });

  it('invokes CTA callbacks and hides optional sections when passed empty arrays', () => {
    const onPrimary = vi.fn();
    const onFinal = vi.fn();

    render(
      <LandingGLTemplate
        brandName="NovaCloud"
        hero={{
          title: 'Özel Ürün Başlığı',
          primaryCtaLabel: 'Şimdi Başla',
          onPrimaryCta: onPrimary,
        }}
        pricingTiers={[]}
        faqItems={[]}
        onFinalCta={onFinal}
        ctaButtonLabel="Hemen Dene"
      />,
    );

    expect(screen.getByText('NovaCloud')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Özel Ürün Başlığı' })).toBeInTheDocument();
    expect(screen.queryByText('Profesyonel')).not.toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /Şimdi Başla/i })[0]);
    expect(onPrimary).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Hemen Dene/i }));
    expect(onFinal).toHaveBeenCalledTimes(1);
  });

  it('toggles theme mode when theme toggle button is clicked', () => {
    render(
      <ThemeProvider defaultMode="dark">
        <LandingGLTemplate />
      </ThemeProvider>,
    );

    const toggleBtn = screen.getByRole('button', { name: /Açık temaya geç/i });
    fireEvent.click(toggleBtn);
    expect(screen.getByRole('button', { name: /Koyu temaya geç/i })).toBeInTheDocument();
  });
});
