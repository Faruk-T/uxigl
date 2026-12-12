#!/usr/bin/env node
/**
 * Syncs upstream `bilalgursen/liquid-glass` shadcn registry files into
 * `src/components/liquid-glass/` without touching uxiGL-specific bridge code.
 *
 * Usage:
 *   node ./scripts/update-liquid-glass.mjs
 *   node ./scripts/update-liquid-glass.mjs --with-deps
 */
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REGISTRY_URL = 'https://liquidglass.onemorethink.dev/r/liquid-glass.json';
const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');
const TARGET_DIR = resolve(ROOT_DIR, 'src/components/liquid-glass');
const META_FILE = join(TARGET_DIR, '.registry-meta.json');
const PREFIX = 'src/components/liquid-glass/';

function sha256(content) {
  return createHash('sha256').update(content, 'utf8').digest('hex');
}

async function listExistingFiles(dir) {
  const results = [];
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(...(await listExistingFiles(full)));
      } else if (entry.name !== '.registry-meta.json') {
        results.push(full);
      }
    }
  } catch {
    // Directory may not exist yet
  }
  return results;
}

async function main() {
  const withDeps = process.argv.includes('--with-deps');
  console.log(`[liquid-glass] Fetching registry from ${REGISTRY_URL}...`);

  const response = await fetch(REGISTRY_URL);
  if (!response.ok) {
    throw new Error(`Registry fetch failed: ${response.status} ${response.statusText}`);
  }

  const manifest = await response.json();
  if (!Array.isArray(manifest.files) || manifest.files.length === 0) {
    throw new Error('Registry manifest contains no files.');
  }

  await mkdir(TARGET_DIR, { recursive: true });

  const writtenRelativePaths = new Set();
  const fileHashes = {};

  for (const file of manifest.files) {
    const rawPath = String(file.path || '').replace(/\\/g, '/');
    const relPath = rawPath.startsWith(PREFIX)
      ? rawPath.slice(PREFIX.length)
      : rawPath.replace(/^components\/liquid-glass\//, '');

    if (!relPath || relPath.includes('..')) {
      throw new Error(`Invalid registry file path: ${file.path}`);
    }

    const destPath = join(TARGET_DIR, relPath);
    await mkdir(dirname(destPath), { recursive: true });
    await writeFile(destPath, file.content, 'utf8');

    writtenRelativePaths.add(relPath);
    fileHashes[relPath] = sha256(file.content);
  }

  // Remove stale files that no longer exist in upstream registry
  const existingFiles = await listExistingFiles(TARGET_DIR);
  let removedCount = 0;
  for (const existing of existingFiles) {
    const rel = relative(TARGET_DIR, existing).replace(/\\/g, '/');
    if (!writtenRelativePaths.has(rel)) {
      await rm(existing, { force: true });
      removedCount += 1;
    }
  }

  const meta = {
    source: REGISTRY_URL,
    name: manifest.name,
    type: manifest.type,
    updatedAt: new Date().toISOString(),
    dependencies: manifest.dependencies ?? [],
    filesCount: writtenRelativePaths.size,
    hashes: fileHashes,
  };
  await writeFile(META_FILE, JSON.stringify(meta, null, 2) + '\n', 'utf8');

  console.log(
    `[liquid-glass] Synced ${writtenRelativePaths.size} files into src/components/liquid-glass/` +
      (removedCount > 0 ? ` (removed ${removedCount} stale)` : '')
  );

  if (withDeps) {
    console.log('[liquid-glass] Updating npm dependencies (@ui-sdk/core, @ui-sdk/react)...');
    execSync('npm update @ui-sdk/core @ui-sdk/react', {
      cwd: ROOT_DIR,
      stdio: 'inherit',
    });
  } else if (Array.isArray(manifest.dependencies) && manifest.dependencies.length > 0) {
    console.log(`[liquid-glass] Upstream dependencies: ${manifest.dependencies.join(', ')}`);
    console.log('[liquid-glass] Run "npm update @ui-sdk/core @ui-sdk/react" or "npm run update:liquid-glass:all" to update npm packages.');
  }
}

main().catch((err) => {
  console.error('[liquid-glass] Sync failed:', err);
  process.exit(1);
});
