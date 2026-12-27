#!/usr/bin/env node
/**
 * Generates static per-route HTML entry files inside `dist/` with baked-in
 * Open Graph & Twitter Card meta tags so social crawlers (X, WhatsApp,
 * LinkedIn, Slack, Discord, Telegram) display each demo's own preview image,
 * title, and description without executing JavaScript.
 *
 * Reads directly from `src/features/landing/DemoCollectionData.ts` (single
 * source of truth).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');
const DATA_PATH = path.join(ROOT, 'src', 'features', 'landing', 'DemoCollectionData.ts');
const SITE_ORIGIN = 'https://uxigl.truncgil.com';

const ROUTE_ALIASES = {
  '/demos/agentman': ['/demos/agoragl'],
};

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function parseDemoEntries(source) {
  const entries = [];
  const blockRegex = /\{\s*id:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?href:\s*'([^']+)'[\s\S]*?description:\s*isTR\s*\?\s*'((?:\\'|[^'])*)'\s*:\s*'((?:\\'|[^'])*)'[\s\S]*?darkImageSrc:\s*'([^']+)'/g;
  let match;
  while ((match = blockRegex.exec(source)) !== null) {
    entries.push({
      id: match[1],
      title: match[2],
      href: match[3],
      descriptionTr: match[4].replaceAll("\\'", "'"),
      descriptionEn: match[5].replaceAll("\\'", "'"),
      darkImageSrc: match[6],
    });
  }
  return entries;
}

function applyMetaTags(html, { title, description, url, image, imageAlt }) {
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const u = escapeHtml(url);
  const img = escapeHtml(image);
  const alt = escapeHtml(imageAlt);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${d}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${u}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${t}" />`,
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${d}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${u}" />`,
    )
    .replace(
      /<meta property="og:image" content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${img}" />`,
    )
    .replace(
      /<meta property="og:image:alt" content="[^"]*"\s*\/?>/,
      `<meta property="og:image:alt" content="${alt}" />`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${t}" />`,
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${d}" />`,
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${img}" />`,
    );
}

function writeRoutePage(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  if (!clean) return;
  const targetDir = path.join(DIST_DIR, clean);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function main() {
  if (!fs.existsSync(INDEX_HTML_PATH)) {
    console.error('[generate-og-pages] dist/index.html not found. Run vite build first.');
    process.exit(1);
  }
  const template = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
  const source = fs.readFileSync(DATA_PATH, 'utf8');
  const entries = parseDemoEntries(source);

  let written = 0;
  for (const entry of entries) {
    const url = `${SITE_ORIGIN}${entry.href}`;
    const image = `${SITE_ORIGIN}${entry.darkImageSrc}`;
    const pageTitle = `${entry.title} — uxiGL Live Demo`;
    const pageHtml = applyMetaTags(template, {
      title: pageTitle,
      description: entry.descriptionEn,
      url,
      image,
      imageAlt: `${entry.title} — uxiGL Preview`,
    });

    writeRoutePage(entry.href, pageHtml);
    written += 1;

    const aliases = ROUTE_ALIASES[entry.href] ?? [];
    for (const alias of aliases) {
      writeRoutePage(alias, pageHtml);
      written += 1;
    }
  }

  console.log(`[generate-og-pages] Generated ${written} static OG route page(s) in dist/.`);
}

main();
