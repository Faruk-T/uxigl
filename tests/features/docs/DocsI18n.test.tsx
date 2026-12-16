// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  DOCS_LOCALE_STORAGE_KEY,
  DocsI18nProvider,
  enDictionary,
  trDictionary,
  useDocsI18n,
} from '../../../src/features/docs/i18n';

const I18nProbe: React.FC = () => {
  const { locale, isTR, setLocale, toggleLocale, t } = useDocsI18n();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="is-tr">{String(isTR)}</span>
      <span data-testid="title">{t('portal.title')}</span>
      <button type="button" onClick={() => setLocale('en')}>
        Set EN
      </button>
      <button type="button" onClick={() => setLocale('tr')}>
        Set TR
      </button>
      <button type="button" onClick={toggleLocale}>
        Toggle
      </button>
    </div>
  );
};

function resetEnvironment(): void {
  localStorage.clear();
  document.documentElement.lang = '';
  window.history.replaceState({}, '', '/docs/getting-started');
}

describe('DocsI18nProvider & localeResolver', () => {
  beforeEach(() => {
    resetEnvironment();
  });

  afterEach(() => {
    cleanup();
    resetEnvironment();
    vi.restoreAllMocks();
  });

  it('defaults to "tr" when URL and storage are empty and syncs <html lang>', () => {
    render(
      <DocsI18nProvider>
        <I18nProbe />
      </DocsI18nProvider>
    );

    expect(screen.getByTestId('locale')).toHaveTextContent('tr');
    expect(screen.getByTestId('is-tr')).toHaveTextContent('true');
    expect(screen.getByTestId('title')).toHaveTextContent(
      trDictionary['portal.title']
    );
    expect(document.documentElement.lang).toBe('tr');
  });

  it('resolves initial locale with priority: URL ?lang > localStorage > default', () => {
    localStorage.setItem(DOCS_LOCALE_STORAGE_KEY, 'tr');
    window.history.replaceState({}, '', '/docs/getting-started?lang=en');

    const { unmount } = render(
      <DocsI18nProvider>
        <I18nProbe />
      </DocsI18nProvider>
    );
    expect(screen.getByTestId('locale')).toHaveTextContent('en');
    expect(screen.getByTestId('title')).toHaveTextContent(
      enDictionary['portal.title']
    );
    unmount();

    resetEnvironment();
    localStorage.setItem(DOCS_LOCALE_STORAGE_KEY, 'en');

    render(
      <DocsI18nProvider>
        <I18nProbe />
      </DocsI18nProvider>
    );
    expect(screen.getByTestId('locale')).toHaveTextContent('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('updates locale, storage, <html lang>, and ?lang while preserving pathname', async () => {
    const user = userEvent.setup();
    render(
      <DocsI18nProvider>
        <I18nProbe />
      </DocsI18nProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Set EN' }));
    expect(screen.getByTestId('locale')).toHaveTextContent('en');
    expect(screen.getByTestId('is-tr')).toHaveTextContent('false');
    expect(screen.getByTestId('title')).toHaveTextContent(
      enDictionary['portal.title']
    );
    expect(localStorage.getItem(DOCS_LOCALE_STORAGE_KEY)).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(window.location.pathname).toBe('/docs/getting-started');
    expect(new URLSearchParams(window.location.search).get('lang')).toBe('en');

    await user.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByTestId('locale')).toHaveTextContent('tr');
    expect(screen.getByTestId('is-tr')).toHaveTextContent('true');
    expect(localStorage.getItem(DOCS_LOCALE_STORAGE_KEY)).toBe('tr');
    expect(document.documentElement.lang).toBe('tr');
    expect(window.location.pathname).toBe('/docs/getting-started');
    expect(new URLSearchParams(window.location.search).get('lang')).toBe('tr');
  });

  it('supports deterministic initialLocale prop override', () => {
    localStorage.setItem(DOCS_LOCALE_STORAGE_KEY, 'tr');
    window.history.replaceState({}, '', '/docs/getting-started?lang=tr');

    render(
      <DocsI18nProvider initialLocale="en">
        <I18nProbe />
      </DocsI18nProvider>
    );

    expect(screen.getByTestId('locale')).toHaveTextContent('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('responds to popstate changes and cleans up listener on unmount', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener');

    const { unmount } = render(
      <DocsI18nProvider>
        <I18nProbe />
      </DocsI18nProvider>
    );
    expect(screen.getByTestId('locale')).toHaveTextContent('tr');

    act(() => {
      window.history.replaceState({}, '', '/docs/getting-started?lang=en');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.getByTestId('locale')).toHaveTextContent('en');
    expect(document.documentElement.lang).toBe('en');

    unmount();
    expect(removeSpy).toHaveBeenCalledWith('popstate', expect.any(Function));
  });
});
