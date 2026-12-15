import { useEffect, useMemo, useRef } from 'react';
import type { DocsLocale } from '../i18n';
import { buildDocsJsonLd, resolveDocsSeo } from './docsSeoMetadata';
import { applyDocsSeoToHead, cleanupManagedSeoTags } from './headDomManager';

/**
 * Synchronizes `document.title`, SEO/OG/Twitter meta tags, canonical + hreflang
 * links, and `TechArticle` JSON-LD structured data for the active documentation
 * topic and locale, restoring the prior title and cleaning up managed tags on unmount.
 */
export function useDocsSeo(topicId: string, locale: DocsLocale): void {
  const previousTitleRef = useRef<string | null>(null);

  const seoPayload = useMemo(() => {
    const seo = resolveDocsSeo(topicId, locale);
    const jsonLd = buildDocsJsonLd(seo);
    return { seo, jsonLd };
  }, [topicId, locale]);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    if (previousTitleRef.current === null) {
      previousTitleRef.current = document.title;
    }

    applyDocsSeoToHead(seoPayload.seo, seoPayload.jsonLd);
    return undefined;
  }, [seoPayload]);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    return () => {
      cleanupManagedSeoTags();
      if (previousTitleRef.current !== null) {
        document.title = previousTitleRef.current;
        previousTitleRef.current = null;
      }
    };
  }, []);
}
