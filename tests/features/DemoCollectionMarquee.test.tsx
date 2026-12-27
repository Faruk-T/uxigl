// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { DemoCollectionMarquee } from '../../src/features/landing/DemoCollectionMarquee';

const MOCK_COLORS = {
  card: '#FFFFFF',
  cardBorder: 'rgba(15, 23, 42, 0.1)',
  border: 'rgba(15, 23, 42, 0.08)',
  text: '#0F172A',
  muted: '#475569',
};

describe('DemoCollectionMarquee', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  function renderMarquee(overrides?: { isTR?: boolean; isDark?: boolean; isMobile?: boolean }) {
    const onNavigate = vi.fn();
    const utils = render(
      <ThemeProvider initialPreferences={{ mode: overrides?.isDark ? 'dark' : 'light' }}>
        <DemoCollectionMarquee
          isTR={overrides?.isTR ?? true}
          isDark={overrides?.isDark ?? false}
          isMobile={overrides?.isMobile ?? false}
          currentRadiusPx={12}
          colors={MOCK_COLORS}
          onNavigate={onNavigate}
        />
      </ThemeProvider>
    );
    return { ...utils, onNavigate };
  }

  it('renders 3 infinite copies of all 22 demos with accessible primary copy', () => {
    renderMarquee();

    const marquee = screen.getByTestId('demo-collection-marquee');
    const sets = marquee.querySelectorAll('.uxi-demo-marquee-set');
    expect(sets.length).toBe(3);

    // Primary copy (middle set) is accessible; clones are aria-hidden
    expect(sets[0].getAttribute('aria-hidden')).toBe('true');
    expect(sets[1].getAttribute('aria-hidden')).toBeNull();
    expect(sets[2].getAttribute('aria-hidden')).toBe('true');

    // All 22 demo cards exist in each set (66 total)
    expect(marquee.querySelectorAll('.uxi-demo-marquee-card').length).toBe(66);

    // Preserved test ids appear once (on the primary copy)
    expect(screen.getByTestId('landing-demo-projectpro')).toBeDefined();
    expect(screen.getByTestId('landing-demo-adlume')).toBeDefined();
    expect(screen.getByTestId('landing-demo-drivepro')).toBeDefined();
    expect(screen.getByTestId('landing-demo-halden')).toBeDefined();
    expect(screen.getByTestId('landing-demo-plusgap')).toBeDefined();
    expect(screen.getByTestId('landing-demo-contentpro')).toBeDefined();
    expect(screen.getByTestId('landing-demo-taskflow')).toBeDefined();
    expect(screen.getByTestId('landing-demo-havendesk')).toBeDefined();
    expect(screen.getByTestId('landing-demo-livacord')).toBeDefined();
    expect(screen.getByTestId('landing-demo-dwellio')).toBeDefined();
    expect(screen.getByTestId('landing-demo-cloudsync')).toBeDefined();
    expect(screen.getByTestId('landing-demo-skillora')).toBeDefined();
    expect(screen.getByTestId('landing-demo-nuvesta')).toBeDefined();
    expect(screen.getByTestId('landing-demo-isogl')).toBeDefined();
    expect(screen.getByTestId('landing-demo-agoragl')).toBeDefined();
    expect(screen.getByTestId('landing-demo-verdantgl')).toBeDefined();
  });

  it('navigates when clicking a demo launch button', () => {
    const { onNavigate } = renderMarquee();

    const projectProCard = screen.getByTestId('landing-demo-projectpro');
    const launchButton = projectProCard.querySelector('button');
    expect(launchButton).not.toBeNull();

    fireEvent.click(launchButton!);
    expect(onNavigate).toHaveBeenCalledWith('demo-projectpro', 'projectpro');
  });

  it('supports mouse drag-to-swipe scrolling and suppresses accidental link click after drag', () => {
    const { onNavigate } = renderMarquee();
    const marquee = screen.getByTestId('demo-collection-marquee');

    Object.defineProperty(marquee, 'scrollLeft', {
      value: 1000,
      writable: true,
      configurable: true,
    });

    fireEvent.mouseDown(marquee, { button: 0, clientX: 500 });
    expect(marquee.className).toContain('is-dragging');

    fireEvent.mouseMove(window, { clientX: 380 });
    expect(marquee.scrollLeft).toBe(1120);

    fireEvent.mouseUp(window);
    expect(marquee.className).not.toContain('is-dragging');

    // Immediate click after a drag should be suppressed
    const firstLink = marquee.querySelector('a');
    expect(firstLink).not.toBeNull();
    fireEvent.click(firstLink!);
    expect(onNavigate).not.toHaveBeenCalled();
  });

  it('triggers smooth horizontal step when clicking previous/next navigation buttons', () => {
    renderMarquee();
    const marquee = screen.getByTestId('demo-collection-marquee');
    const scrollByMock = vi.fn();
    marquee.scrollBy = scrollByMock;

    fireEvent.click(screen.getByRole('button', { name: 'Sonraki demo' }));
    expect(scrollByMock).toHaveBeenCalledWith({ left: 460, behavior: 'smooth' });

    fireEvent.click(screen.getByRole('button', { name: 'Önceki demo' }));
    expect(scrollByMock).toHaveBeenCalledWith({ left: -460, behavior: 'smooth' });
  });

  it('renders real light and dark screenshot images for all 8 demos', () => {
    const { rerender } = renderMarquee({ isDark: false });
    const lightProjectPro = screen
      .getByTestId('landing-demo-projectpro')
      .querySelector('img');
    const lightAdlume = screen
      .getByTestId('landing-demo-adlume')
      .querySelector('img');

    expect(lightProjectPro?.getAttribute('src')).toBe('/demos/projectpro-light.jpg');
    expect(lightAdlume?.getAttribute('src')).toBe('/demos/adlume-light.jpg');

    rerender(
      <ThemeProvider initialPreferences={{ mode: 'dark' }}>
        <DemoCollectionMarquee
          isTR={true}
          isDark={true}
          isMobile={false}
          currentRadiusPx={12}
          colors={MOCK_COLORS}
          onNavigate={vi.fn()}
        />
      </ThemeProvider>
    );

    const darkProjectPro = screen
      .getByTestId('landing-demo-projectpro')
      .querySelector('img');
    const darkAdlume = screen
      .getByTestId('landing-demo-adlume')
      .querySelector('img');

    expect(darkProjectPro?.getAttribute('src')).toBe('/demos/projectpro-dark.jpg');
    expect(darkAdlume?.getAttribute('src')).toBe('/demos/adlume-dark.jpg');
  });

  it('renders localized English labels and category tabs when isTR is false', () => {
    renderMarquee({ isTR: false });

    expect(screen.getByText('uxiGL Live Demo Collection')).toBeDefined();
    expect(screen.getByRole('button', { name: 'Next demo' })).toBeDefined();
    expect(screen.getByRole('button', { name: 'Previous demo' })).toBeDefined();
    expect(screen.getByRole('tab', { name: /Landing & Comms/i })).toBeDefined();
    expect(screen.getByRole('tab', { name: /Enterprise & Ops/i })).toBeDefined();
  });

  it('filters demos by selected i18n category tab and switches back to All marquee', () => {
    renderMarquee({ isTR: true });

    const landingTab = screen.getByTestId('demo-category-landing');
    fireEvent.click(landingTab);
    expect(landingTab.getAttribute('aria-selected')).toBe('true');

    const grid = screen.getByTestId('demo-collection-filtered-grid');
    expect(grid.querySelectorAll('.uxi-demo-marquee-card').length).toBe(3);
    expect(screen.getByTestId('landing-demo-livacord')).toBeDefined();
    expect(screen.getByTestId('landing-demo-dwellio')).toBeDefined();
    expect(screen.getByTestId('landing-demo-cloudsync')).toBeDefined();
    expect(screen.queryByTestId('landing-demo-havendesk')).toBeNull();

    const enterpriseTab = screen.getByTestId('demo-category-enterprise');
    fireEvent.click(enterpriseTab);
    expect(grid.querySelectorAll('.uxi-demo-marquee-card').length).toBe(6);
    expect(screen.getByTestId('landing-demo-havendesk')).toBeDefined();

    fireEvent.click(screen.getByTestId('demo-category-agent-ops'));
    expect(grid.querySelectorAll('.uxi-demo-marquee-card').length).toBe(1);
    expect(screen.getByTestId('landing-demo-agoragl')).toBeDefined();

    fireEvent.click(screen.getByTestId('demo-category-all'));
    expect(screen.getByTestId('demo-collection-marquee')).toBeDefined();
  });

  it('switches LivaCord and HavenDesk preview images between light and dark themes', () => {
    const { rerender } = renderMarquee({ isDark: false });

    expect(screen.getByTestId('landing-demo-livacord').querySelector('img')?.getAttribute('src')).toBe('/demos/livacord-light.jpg');
    expect(screen.getByTestId('landing-demo-havendesk').querySelector('img')?.getAttribute('src')).toBe('/demos/havendesk-light.jpg');
    expect(screen.getByTestId('landing-demo-dwellio').querySelector('img')?.getAttribute('src')).toBe('/demos/dwellio-light.jpg');
    expect(screen.getByTestId('landing-demo-cloudsync').querySelector('img')?.getAttribute('src')).toBe('/demos/cloudsync-light.jpg');

    rerender(
      <ThemeProvider initialPreferences={{ mode: 'dark' }}>
        <DemoCollectionMarquee
          isTR={true}
          isDark={true}
          isMobile={false}
          currentRadiusPx={12}
          colors={MOCK_COLORS}
          onNavigate={vi.fn()}
        />
      </ThemeProvider>
    );

    expect(screen.getByTestId('landing-demo-livacord').querySelector('img')?.getAttribute('src')).toBe('/demos/livacord-dark.jpg');
    expect(screen.getByTestId('landing-demo-havendesk').querySelector('img')?.getAttribute('src')).toBe('/demos/havendesk-dark.jpg');
    expect(screen.getByTestId('landing-demo-dwellio').querySelector('img')?.getAttribute('src')).toBe('/demos/dwellio-dark.jpg');
    expect(screen.getByTestId('landing-demo-cloudsync').querySelector('img')?.getAttribute('src')).toBe('/demos/cloudsync-dark.jpg');
  });

  it('applies async image decoding, lazy loading on non-priority/clone images, and exposes per-card CLI copy buttons', () => {
    renderMarquee();

    const marquee = screen.getByTestId('demo-collection-marquee');
    const sets = marquee.querySelectorAll('.uxi-demo-marquee-set');

    // Clone sets must strictly lazy-load all images
    const cloneImgs = sets[0].querySelectorAll('img');
    expect(cloneImgs.length).toBeGreaterThan(0);
    for (const img of Array.from(cloneImgs)) {
      expect(img.getAttribute('loading')).toBe('lazy');
      expect(img.getAttribute('decoding')).toBe('async');
    }

    // Primary copy exposes one-click CLI install button for selective adoption
    const cliBtn = screen.getByTestId('copy-cli-skillora');
    expect(cliBtn.getAttribute('title')).toBe('npx truncgil-uxigl add screen:skillora');
    fireEvent.click(cliBtn);
  });
});
