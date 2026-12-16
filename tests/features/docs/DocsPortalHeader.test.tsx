// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  (globalThis as unknown as { __UXIGL_VERSION__: string }).__UXIGL_VERSION__ =
    '3.4.6';
});

import { DocsPortalHeader } from '../../../src/features/docs/components/DocsPortalHeader';
import { buildDocsChapters } from '../../../src/features/docs/data/docsChapters';
import {
  DocsI18nProvider,
  enDictionary,
  trDictionary,
} from '../../../src/features/docs/i18n';

const CHAPTERS = buildDocsChapters(() => {});

function resetEnvironment(): void {
  localStorage.clear();
  document.documentElement.lang = '';
  window.history.replaceState({}, '', '/docs/getting-started');
}

describe('DocsPortalHeader — i18n, semantic nav & A11y', () => {
  beforeEach(() => {
    resetEnvironment();
  });

  afterEach(() => {
    cleanup();
    resetEnvironment();
    vi.restoreAllMocks();
  });

  it('renders semantic <nav>, 9-chapter subtitle, and aria-current="page" only on active chapter', () => {
    const onTopicSelect = vi.fn();
    render(
      <DocsI18nProvider initialLocale="tr">
        <DocsPortalHeader
          chapters={CHAPTERS}
          currentTopic="osgl-workspace"
          onTopicSelect={onTopicSelect}
        />
      </DocsI18nProvider>
    );

    expect(screen.getByText(trDictionary['portal.subtitle'])).toBeInTheDocument();
    expect(screen.getByText(/9 ana bölüm/i)).toBeInTheDocument();

    const nav = screen.getByRole('navigation', {
      name: trDictionary['nav.chaptersAriaLabel'],
    });
    const links = within(nav).getAllByRole('link');
    expect(links).toHaveLength(CHAPTERS.length);

    const activeLinks = links.filter(
      (link) => link.getAttribute('aria-current') === 'page'
    );
    expect(activeLinks).toHaveLength(1);
    expect(activeLinks[0]).toHaveAttribute(
      'href',
      '/docs/osgl-workspace?lang=tr'
    );
  });

  it('preserves ?lang on chapter hrefs and invokes onTopicSelect on click', async () => {
    const user = userEvent.setup();
    const onTopicSelect = vi.fn();

    render(
      <DocsI18nProvider initialLocale="en">
        <DocsPortalHeader
          chapters={CHAPTERS}
          currentTopic="getting-started"
          onTopicSelect={onTopicSelect}
        />
      </DocsI18nProvider>
    );

    const nav = screen.getByRole('navigation', {
      name: enDictionary['nav.chaptersAriaLabel'],
    });
    const themingLink = within(nav).getByRole('link', {
      name: /7\. Design Types/i,
    });
    expect(themingLink).toHaveAttribute('href', '/docs/theming-tokens?lang=en');

    await user.click(themingLink);
    expect(onTopicSelect).toHaveBeenCalledWith('theming-tokens');
  });

  it('exposes accessible language switcher and updates copy, nav label, and ?lang hrefs on TR <-> EN toggle', async () => {
    const user = userEvent.setup();
    render(
      <DocsI18nProvider initialLocale="tr">
        <DocsPortalHeader
          chapters={CHAPTERS}
          currentTopic="getting-started"
          onTopicSelect={vi.fn()}
        />
      </DocsI18nProvider>
    );

    const switcher = screen.getByRole('tablist', {
      name: trDictionary['lang.switcherAriaLabel'],
    });
    const enTab = within(switcher).getByRole('tab', {
      name: trDictionary['lang.enLabel'],
    });
    await user.click(enTab);

    expect(screen.getByText(enDictionary['portal.title'])).toBeInTheDocument();
    expect(screen.getByText(/9 chapters/i)).toBeInTheDocument();

    const enNav = screen.getByRole('navigation', {
      name: enDictionary['nav.chaptersAriaLabel'],
    });
    const firstLink = within(enNav).getAllByRole('link')[0];
    expect(firstLink).toHaveAttribute('href', '/docs/getting-started?lang=en');
  });
});
