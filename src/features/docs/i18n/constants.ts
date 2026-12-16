import type { DocsLocale } from './types';

/** localStorage key used to persist the active documentation locale. */
export const DOCS_LOCALE_STORAGE_KEY = 'uxigl:docs:locale';

/** URL query parameter used to resolve and synchronize the documentation locale. */
export const DOCS_LOCALE_QUERY_PARAM = 'lang';

/** Fallback documentation locale when neither URL nor storage specifies one. */
export const DEFAULT_DOCS_LOCALE: DocsLocale = 'tr';

/** Exhaustive list of supported documentation locales. */
export const SUPPORTED_DOCS_LOCALES = ['tr', 'en'] as const satisfies readonly DocsLocale[];
