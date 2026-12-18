const FILEMANGL_STYLE_ID = 'filemangl-core-styles';
const LAYER_HEADER = '@layer filemangl, theme, base, utilities;';

let headObserver: MutationObserver | null = null;

function wrapStyleElement(styleEl: HTMLStyleElement): void {
  if (styleEl.dataset.uxiglLayered === 'true') return;
  const rawCss = styleEl.textContent ?? '';
  const trimmed = rawCss.trim();
  if (trimmed.length === 0) {
    styleEl.dataset.uxiglLayered = 'true';
    return;
  }
  if (!trimmed.startsWith('@layer ')) {
    styleEl.textContent = `${LAYER_HEADER}\n@layer filemangl {\n${rawCss}\n}`;
  }
  styleEl.dataset.uxiglLayered = 'true';
}

function wrapExistingStyle(): boolean {
  if (
    typeof document === 'undefined' ||
    typeof document.getElementById !== 'function' ||
    typeof HTMLStyleElement === 'undefined'
  ) {
    return false;
  }
  const styleEl = document.getElementById(FILEMANGL_STYLE_ID);
  if (!(styleEl instanceof HTMLStyleElement)) return false;
  wrapStyleElement(styleEl);
  return true;
}

/**
 * Ensures FileManGL's runtime-injected `<style id="filemangl-core-styles">`
 * (bundled Tailwind v3 utilities/preflight) is wrapped inside `@layer filemangl`
 * so it sits below Tailwind v4 `@layer theme, base, utilities` and never crushes
 * utility classes in Liquid Glass or host apps.
 *
 * SSR-safe and idempotent: also attaches a single lightweight `MutationObserver`
 * on `document.head` so even lazily-loaded `filemangl` chunks are wrapped the
 * moment they inject their `<style>` tag.
 */
export function ensureFileManGLStyleLayer(): void {
  if (typeof document === 'undefined') return;
  wrapExistingStyle();

  if (headObserver || typeof MutationObserver === 'undefined' || !document.head) {
    return;
  }

  headObserver = new MutationObserver((mutations) => {
    if (typeof HTMLStyleElement === 'undefined') return;
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node instanceof HTMLStyleElement && node.id === FILEMANGL_STYLE_ID) {
          wrapStyleElement(node);
        }
      }
    }
  });

  headObserver.observe(document.head, { childList: true });
}

/** Disconnects the singleton head observer (intended for test teardown). */
export function disconnectFileManGLStyleLayerObserver(): void {
  headObserver?.disconnect();
  headObserver = null;
}

ensureFileManGLStyleLayer();
