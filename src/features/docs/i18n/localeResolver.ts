import {
  DEFAULT_DOCS_LOCALE,
  DOCS_LOCALE_QUERY_PARAM,
  DOCS_LOCALE_STORAGE_KEY,
  SUPPORTED_DOCS_LOCALES,
} from './constants';
import type { DocsLocale } from './types';

/**
 * Type guard verifying whether an unknown value is a supported `DocsLocale`.
 */
export function isDocsLocale(value: unknown): value is DocsLocale {
  if (typeof value !== 'string') return false;
  return (SUPPORTED_DOCS_LOCALES as readonly string[]).includes(value);
}

/**
 * Reads a valid `?lang=` query parameter from `window.location.search` if available.
 */
export function readLocaleFromUrl(): DocsLocale | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const raw = params.get(DOCS_LOCALE_QUERY_PARAM)?.trim().toLowerCase();
  return isDocsLocale(raw) ? raw : null;
}

/**
 * Reads a valid persisted locale from `window.localStorage` if accessible.
 */
function readLocaleFromStorage(): DocsLocale | null {
  if (typeof window === 'undefined') return null;

  try {
    const stored = window.localStorage.getItem(DOCS_LOCALE_STORAGE_KEY)?.trim().toLowerCase();
    return isDocsLocale(stored) ? stored : null;
  } catch {
    return null;
  }
}

/**
 * Resolves the initial documentation locale using deterministic priority:
 * 1. URL query parameter (`?lang=tr|en`)
 * 2. `localStorage` (`uxigl:docs:locale`)
 * 3. `DEFAULT_DOCS_LOCALE` (`'tr'`)
 */
export function readInitialDocsLocale(): DocsLocale {
  const fromUrl = readLocaleFromUrl();
  if (fromUrl) return fromUrl;

  const fromStorage = readLocaleFromStorage();
  if (fromStorage) return fromStorage;

  return DEFAULT_DOCS_LOCALE;
}

/**
 * Persists the active documentation locale to `localStorage`, synchronizes
 * `<html lang="...">`, and updates the `?lang=` query parameter via
 * `window.history.replaceState` without altering the URL pathname.
 */
export function persistDocsLocale(locale: DocsLocale): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale;
  }

  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(DOCS_LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }

  try {
    const url = new URL(window.location.href);
    if (url.searchParams.get(DOCS_LOCALE_QUERY_PARAM) === locale) return;

    url.searchParams.set(DOCS_LOCALE_QUERY_PARAM, locale);
    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(window.history.state, '', nextUrl);
  } catch {
    // Ignore opaque-origin or restricted history environments.
  }
}
