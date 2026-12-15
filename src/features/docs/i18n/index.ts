export {
  DEFAULT_DOCS_LOCALE,
  DOCS_LOCALE_QUERY_PARAM,
  DOCS_LOCALE_STORAGE_KEY,
  SUPPORTED_DOCS_LOCALES,
} from './constants';
export { enDictionary } from './dictionaries/en';
export { trDictionary } from './dictionaries/tr';
export { DocsI18nProvider, useDocsI18n } from './DocsI18nProvider';
export {
  isDocsLocale,
  persistDocsLocale,
  readInitialDocsLocale,
  readLocaleFromUrl,
} from './localeResolver';
export type {
  DocsDictionary,
  DocsI18nContextValue,
  DocsI18nProviderProps,
  DocsLocale,
  DocsTranslationKey,
} from './types';
