#!/usr/bin/env node
/**
 * Audits public/demos preview assets and optionally converts large JPG/PNG
 * screenshots into 1280x800 WebP thumbnails when `sharp` is available.
 *
 * Usage:
 *   node ./scripts/optimize-demo-previews.mjs          # Audit report
 *   node ./scripts/optimize-demo-previews.mjs --write  # Generate .webp siblings (requires sharp)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEMOS_DIR = path.resolve(__dirname, '..', 'public', 'demos');
const WARN_THRESHOLD_KB = 350;
const writeMode = process.argv.includes('--write');

async function main() {
  if (!fs.existsSync(DEMOS_DIR)) {
    console.log('No public/demos directory found.');
    return;
  }

  const files = fs
    .readdirSync(DEMOS_DIR)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .map((name) => {
      const fullPath = path.join(DEMOS_DIR, name);
      const bytes = fs.statSync(fullPath).size;
      return { name, fullPath, bytes, kb: Math.round((bytes / 1024) * 10) / 10 };
    })
    .sort((a, b) => b.bytes - a.bytes);

  const totalMb = (files.reduce((acc, f) => acc + f.bytes, 0) / (1024 * 1024)).toFixed(2);
  const oversized = files.filter((f) => f.kb > WARN_THRESHOLD_KB);

  console.log(`public/demos audit: ${files.length} images, ${totalMb} MB total.`);
  console.log(`Images > ${WARN_THRESHOLD_KB} KB: ${oversized.length}`);
  for (const img of oversized.slice(0, 12)) {
    console.log(`  - ${img.name.padEnd(32)} ${img.kb} KB`);
  }

  if (!writeMode) {
    if (oversized.length > 0) {
      console.log('\nTip: Run with --write (with `sharp` installed) to generate 1280x800 WebP previews.');
    }
    return;
  }

  let sharp;
  try {
    const mod = await import('sharp');
    sharp = mod.default;
  } catch {
    console.error('\n`sharp` is not installed. Install it as a devDependency or run `npx -p sharp node ./scripts/optimize-demo-previews.mjs --write`.');
    process.exit(1);
  }

  let converted = 0;
  let savedBytes = 0;
  for (const img of files) {
    if (/\.webp$/i.test(img.name)) continue;
    const outPath = img.fullPath.replace(/\.(jpe?g|png)$/i, '.webp');
    await sharp(img.fullPath)
      .resize(1280, 800, { fit: 'cover', position: 'top' })
      .webp({ quality: 82 })
      .toFile(outPath);
    const outBytes = fs.statSync(outPath).size;
    savedBytes += Math.max(0, img.bytes - outBytes);
    converted += 1;
  }

  console.log(
    `\nConverted ${converted} image(s) to 1280x800 WebP (~${(savedBytes / (1024 * 1024)).toFixed(2)} MB potential transfer savings).`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
