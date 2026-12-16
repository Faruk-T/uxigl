import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { enDictionary } from './dictionaries/en';
import { trDictionary } from './dictionaries/tr';
import {
  persistDocsLocale,
  readInitialDocsLocale,
  readLocaleFromUrl,
} from './localeResolver';
import type {
  DocsDictionary,
  DocsI18nContextValue,
  DocsI18nProviderProps,
  DocsLocale,
  DocsTranslationKey,
} from './types';

const DOCS_DICTIONARIES: Record<DocsLocale, DocsDictionary> = {
  tr: trDictionary,
  en: enDictionary,
};

const DocsI18nContext = createContext<DocsI18nContextValue | null>(null);

/**
 * Provides zero-dependency TR/EN internationalization state for the uxiGL
 * documentation portal with URL (`?lang=`), `localStorage`, and `<html lang>`
 * synchronization.
 */
export const DocsI18nProvider: React.FC<DocsI18nProviderProps> = ({
  children,
  initialLocale,
}) => {
  const [locale, setLocaleState] = useState<DocsLocale>(
    () => initialLocale ?? readInitialDocsLocale()
  );

  useEffect(() => {
    persistDocsLocale(locale);
  }, [locale]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handlePopState = () => {
      const urlLocale = readLocaleFromUrl();
      if (!urlLocale) return;
      setLocaleState((prev) => (prev === urlLocale ? prev : urlLocale));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setLocale = useCallback((nextLocale: DocsLocale) => {
    setLocaleState((prev) => (prev === nextLocale ? prev : nextLocale));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'tr' ? 'en' : 'tr'));
  }, []);

  const t = useCallback(
    (key: DocsTranslationKey): string => DOCS_DICTIONARIES[locale][key],
    [locale]
  );

  const value = useMemo<DocsI18nContextValue>(
    () => ({
      locale,
      isTR: locale === 'tr',
      setLocale,
      toggleLocale,
      t,
    }),
    [locale, setLocale, toggleLocale, t]
  );

  return (
    <DocsI18nContext.Provider value={value}>
      {children}
    </DocsI18nContext.Provider>
  );
};

/**
 * Returns the active documentation `i18n` context (`locale`, `isTR`,
 * `setLocale`, `toggleLocale`, `t`). Must be used inside `DocsI18nProvider`.
 */
export function useDocsI18n(): DocsI18nContextValue {
  const ctx = useContext(DocsI18nContext);
  if (!ctx) {
    throw new Error('useDocsI18n must be used within a DocsI18nProvider.');
  }
  return ctx;
}
