export {
  DEFAULT_DOCS_SEO_ENTRY,
  JSON_LD_SCRIPT_ID,
  SEO_MANAGED_ATTR,
  UXIGL_BRAND_NAME,
  UXIGL_PUBLISHER,
  UXIGL_REPO_URL,
  UXIGL_SITE_URL,
} from './constants';
export {
  buildDocsJsonLd,
  DOCS_SEO_MAP,
  resolveDocsSeo,
} from './docsSeoMetadata';
export {
  applyDocsSeoToHead,
  cleanupManagedSeoTags,
  upsertJsonLd,
  upsertLinkTag,
  upsertMetaTag,
} from './headDomManager';
export type {
  DocsSeoEntry,
  OrganizationJsonLd,
  ResolvedDocsSeo,
  SoftwareSourceCodeJsonLd,
  TechArticleJsonLd,
} from './types';
export { useDocsSeo } from './useDocsSeo';
