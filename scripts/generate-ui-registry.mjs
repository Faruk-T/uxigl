#!/usr/bin/env node
/**
 * Generates `registry/ui-registry.json` by scanning `src/features/demos/`.
 * Produces selectable `screens` and atomic `blocks` with exact file lists
 * and detected optional peer dependencies so consumers can copy ONLY the
 * interfaces they need via `npx truncgil-uxigl add screen:<id> block:<id>`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DEMOS_DIR = path.join(ROOT, 'src', 'features', 'demos');
const OUT_FILE = path.join(ROOT, 'registry', 'ui-registry.json');

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function toKebab(name) {
  return name
    .replace(/\.(tsx|ts|css)$/i, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full));
    } else if (/\.(tsx|ts|css)$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function detectOptionalPeers(filePaths) {
  const peers = new Set();
  for (const full of filePaths) {
    if (!fs.existsSync(full)) continue;
    const text = fs.readFileSync(full, 'utf8');
    if (/from\s+['"]sheetgl|SheetGLGridAdapter/.test(text)) peers.add('sheetgl');
    if (/from\s+['"]filemangl|FileManGLExplorerAdapter/.test(text)) peers.add('filemangl');
    if (/@ui-sdk\/|components\/liquid-glass/.test(text)) {
      peers.add('@ui-sdk/core');
      peers.add('@ui-sdk/react');
    }
  }
  return Array.from(peers).sort();
}

function findRootEntryFile(folderName) {
  const rootFiles = fs
    .readdirSync(DEMOS_DIR, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith('Demo.tsx'))
    .map((d) => d.name);

  const normalizedFolder = folderName.toLowerCase().replace(/[^a-z0-9]/g, '');
  const match = rootFiles.find((file) => {
    const base = file.replace(/GLDemo\.tsx$|Demo\.tsx$/i, '').toLowerCase().replace(/[^a-z0-9]/g, '');
    return base === normalizedFolder;
  });

  return match ? path.join(DEMOS_DIR, match) : null;
}

function buildRegistry() {
  const entries = fs.readdirSync(DEMOS_DIR, { withFileTypes: true });
  const screens = {};
  const blocks = {};

  // 1. Modular folder-based screens (e.g. skillora, nuvesta, cloudsync, ...)
  const folderNames = entries
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();

  const claimedRootFiles = new Set();

  for (const folder of folderNames) {
    const folderAbs = path.join(DEMOS_DIR, folder);
    const folderFiles = walkFiles(folderAbs);
    const rootEntry = findRootEntryFile(folder);
    if (rootEntry) claimedRootFiles.add(path.basename(rootEntry));

    const allFilesAbs = rootEntry ? [rootEntry, ...folderFiles] : folderFiles;
    const relFiles = allFilesAbs.map((f) => toPosix(path.relative(ROOT, f))).sort();
    const cssFiles = folderFiles.filter((f) => f.endsWith('.css')).map((f) => toPosix(path.relative(ROOT, f)));
    const supportFiles = folderFiles
      .filter((f) => /types?\.ts$|theme\.ts$|data\.ts$/i.test(path.basename(f)))
      .map((f) => toPosix(path.relative(ROOT, f)));

    const screenId = folder.toLowerCase();
    const title = rootEntry
      ? path.basename(rootEntry, '.tsx')
      : `${folder.charAt(0).toUpperCase()}${folder.slice(1)}Screen`;

    const screenBlockIds = [];
    const componentFiles = folderFiles.filter((f) => f.endsWith('.tsx'));

    for (const compAbs of componentFiles) {
      const compName = path.basename(compAbs, '.tsx');
      const rawSlug = toKebab(compName);
      const blockId = rawSlug.startsWith(`${screenId}-`) ? rawSlug : `${screenId}-${rawSlug}`;
      const blockFiles = Array.from(
        new Set([toPosix(path.relative(ROOT, compAbs)), ...cssFiles, ...supportFiles]),
      ).sort();

      blocks[blockId] = {
        id: blockId,
        screenId,
        name: compName,
        entry: toPosix(path.relative(ROOT, compAbs)),
        files: blockFiles,
        optionalPeers: detectOptionalPeers(blockFiles.map((rel) => path.join(ROOT, rel))),
      };
      screenBlockIds.push(blockId);
    }

    screens[screenId] = {
      id: screenId,
      title,
      entry: rootEntry
        ? toPosix(path.relative(ROOT, rootEntry))
        : relFiles.find((f) => f.endsWith('.tsx')) || relFiles[0],
      files: relFiles,
      blocks: screenBlockIds.sort(),
      optionalPeers: detectOptionalPeers(allFilesAbs),
    };
  }

  // 2. Single-file standalone demo screens (e.g. CargoGLDemo, SynthGLDemo, ...)
  const standaloneFiles = entries
    .filter((e) => e.isFile() && e.name.endsWith('Demo.tsx') && !claimedRootFiles.has(e.name))
    .map((e) => e.name)
    .sort();

  for (const fileName of standaloneFiles) {
    const abs = path.join(DEMOS_DIR, fileName);
    const base = fileName.replace(/GLDemo\.tsx$|Demo\.tsx$/i, '');
    const screenId = toKebab(base);
    const rel = toPosix(path.relative(ROOT, abs));

    screens[screenId] = {
      id: screenId,
      title: fileName.replace(/\.tsx$/, ''),
      entry: rel,
      files: [rel],
      blocks: [],
      optionalPeers: detectOptionalPeers([abs]),
    };
  }

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

  return {
    version: pkg.version,
    generatedAt: new Date().toISOString().slice(0, 10),
    screenCount: Object.keys(screens).length,
    blockCount: Object.keys(blocks).length,
    screens,
    blocks,
  };
}

const registry = buildRegistry();
fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, `${JSON.stringify(registry, null, 2)}\n`, 'utf8');
console.log(
  `Generated registry/ui-registry.json (${registry.screenCount} screens, ${registry.blockCount} atomic blocks).`,
);
