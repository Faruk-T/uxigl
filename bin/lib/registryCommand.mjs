import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, '..', '..');
const REGISTRY_PATH = path.join(PKG_ROOT, 'registry', 'ui-registry.json');

const CYAN = '\x1b[36m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const BOLD = '\x1b[1m';
const DIM = '\x1b[2m';
const RESET = '\x1b[0m';

export function loadUiRegistry() {
  if (!fs.existsSync(REGISTRY_PATH)) {
    throw new Error(
      'UI registry manifest not found (registry/ui-registry.json). Run `npm run generate:registry`.',
    );
  }
  return JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
}

/**
 * Rewrites internal uxiGL monorepo relative imports to public package
 * subpath imports so copied screen/block source files compile cleanly
 * inside any consumer React project.
 */
export function rewriteImportsForConsumer(sourceCode) {
  return sourceCode
    .replace(
      /from\s+['"](?:\.\.\/)+providers\/(?:ThemeProvider|ToastProvider|LiquidGlassContext)['"]/g,
      "from 'truncgil-uxigl/core'",
    )
    .replace(
      /from\s+['"](?:\.\.\/)+components\/(?:primitives|composites|brand\/[^'"]+)['"]/g,
      "from 'truncgil-uxigl/core'",
    )
    .replace(
      /from\s+['"](?:\.\.\/)+components\/liquid-glass(?:\/[^'"]+)?['"]/g,
      "from 'truncgil-uxigl/liquid-glass'",
    )
    .replace(
      /from\s+['"](?:\.\.\/)+core\/[^'"]+['"]/g,
      "from 'truncgil-uxigl/core'",
    )
    .replace(
      /from\s+['"](?:\.\.\/)+hooks\/[^'"]+['"]/g,
      "from 'truncgil-uxigl/core'",
    );
}

/**
 * Resolves a CLI target token such as:
 *   - `screen:skillora`
 *   - `block:skillora-calendar-panel`
 *   - `skillora` (bare screen id)
 *   - `skillora-calendar-panel` (bare block id)
 */
export function resolveRegistryTarget(rawToken, registry = loadUiRegistry()) {
  const token = String(rawToken || '').trim().toLowerCase();
  if (!token) return null;

  if (token.startsWith('screen:')) {
    const id = token.slice('screen:'.length);
    const entry = registry.screens[id];
    return entry ? { kind: 'screen', ...entry } : null;
  }

  if (token.startsWith('block:')) {
    const id = token.slice('block:'.length);
    const entry = registry.blocks[id];
    return entry ? { kind: 'block', ...entry } : null;
  }

  if (registry.screens[token]) {
    return { kind: 'screen', ...registry.screens[token] };
  }

  if (registry.blocks[token]) {
    return { kind: 'block', ...registry.blocks[token] };
  }

  return null;
}

export function printRegistryList(kind = 'screens', filterScreen = null) {
  const registry = loadUiRegistry();

  if (kind === 'blocks') {
    const list = Object.values(registry.blocks).filter(
      (b) => !filterScreen || b.screenId === filterScreen.toLowerCase(),
    );
    console.log(`${BOLD}Selectable uxiGL Atomic Blocks (${list.length}):${RESET}`);
    for (const block of list) {
      console.log(
        `  ${CYAN}block:${block.id.padEnd(32)}${RESET} ${DIM}(screen: ${block.screenId}, ${block.files.length} files)${RESET}`,
      );
    }
    console.log(`\n${DIM}Example: npx truncgil-uxigl add block:${list[0]?.id || 'skillora-calendar-panel'}${RESET}\n`);
    return;
  }

  const screens = Object.values(registry.screens);
  console.log(`${BOLD}Selectable uxiGL Screens (${screens.length}):${RESET}`);
  for (const screen of screens) {
    const peers = screen.optionalPeers.length
      ? `${YELLOW}peers: ${screen.optionalPeers.join(', ')}${RESET}`
      : `${GREEN}zero extra peers${RESET}`;
    console.log(
      `  ${CYAN}screen:${screen.id.padEnd(16)}${RESET} ${BOLD}${screen.title.padEnd(22)}${RESET} ${DIM}${screen.files.length} files, ${screen.blocks.length} blocks${RESET} (${peers})`,
    );
  }
  console.log(`\n${DIM}Example: npx truncgil-uxigl add screen:skillora screen:nuvesta${RESET}\n`);
}

function parseRegistryFlags(rawArgs) {
  let outDir = 'src/components/uxigl';
  let dryRun = false;
  let overwrite = false;
  const targets = [];

  for (let i = 0; i < rawArgs.length; i++) {
    const arg = rawArgs[i];
    if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--overwrite' || arg === '--force') {
      overwrite = true;
    } else if (arg === '--dir' || arg === '-d') {
      outDir = rawArgs[++i] || outDir;
    } else if (arg.startsWith('--dir=')) {
      outDir = arg.split('=')[1] || outDir;
    } else if (!arg.startsWith('-')) {
      targets.push(arg);
    }
  }

  return { targets, outDir, dryRun, overwrite };
}

/**
 * Copies only the requested screen/block source files into the consumer
 * project with rewritten package imports, without pulling unused demos.
 */
export function handleRegistryAdd(rawArgs, { cwd = process.cwd() } = {}) {
  const registry = loadUiRegistry();
  const { targets, outDir, dryRun, overwrite } = parseRegistryFlags(rawArgs);

  if (targets.length === 0) {
    throw new Error('Specify at least one screen or block, e.g. `npx truncgil-uxigl add screen:skillora`.');
  }

  const resolved = [];
  for (const token of targets) {
    const match = resolveRegistryTarget(token, registry);
    if (!match) {
      throw new Error(
        `Unknown screen or block "${token}". Run \`npx truncgil-uxigl list screens\` or \`list blocks\` to inspect available items.`,
      );
    }
    resolved.push(match);
  }

  const fileSet = new Set();
  const optionalPeers = new Set();
  for (const item of resolved) {
    for (const rel of item.files) fileSet.add(rel);
    for (const peer of item.optionalPeers) optionalPeers.add(peer);
  }

  const plannedWrites = [];
  const baseTargetDir = path.resolve(cwd, outDir);

  for (const rel of Array.from(fileSet).sort()) {
    const srcAbs = path.join(PKG_ROOT, rel);
    const subRel = rel.replace(/^src\/features\/demos\//, '');
    const destAbs = path.join(baseTargetDir, subRel);
    plannedWrites.push({ rel, srcAbs, destAbs });
  }

  console.log(`${BOLD}uxiGL Selective UI Copy Plan:${RESET}`);
  console.log(`  • Targets       : ${CYAN}${resolved.map((r) => `${r.kind}:${r.id}`).join(', ')}${RESET}`);
  console.log(`  • Files         : ${GREEN}${plannedWrites.length} file(s)${RESET}`);
  console.log(`  • Destination   : ${BOLD}${baseTargetDir}${RESET}`);
  if (optionalPeers.size > 0) {
    console.log(`  • Peer Packages : ${YELLOW}${Array.from(optionalPeers).join(', ')}${RESET}`);
  } else {
    console.log(`  • Peer Packages : ${GREEN}none required (core only)${RESET}`);
  }

  if (dryRun) {
    console.log(`\n${GREEN}✔ Dry-run complete. Planned files:${RESET}`);
    for (const w of plannedWrites) {
      console.log(`  ${DIM}+ ${path.relative(cwd, w.destAbs)}${RESET}`);
    }
    return { resolved, files: plannedWrites, optionalPeers: Array.from(optionalPeers), dryRun: true };
  }

  let written = 0;
  let skipped = 0;
  for (const w of plannedWrites) {
    if (!fs.existsSync(w.srcAbs)) continue;
    if (fs.existsSync(w.destAbs) && !overwrite) {
      skipped += 1;
      continue;
    }
    fs.mkdirSync(path.dirname(w.destAbs), { recursive: true });
    const raw = fs.readFileSync(w.srcAbs, 'utf8');
    const transformed = /\.(tsx|ts)$/i.test(w.srcAbs)
      ? rewriteImportsForConsumer(raw)
      : raw;
    fs.writeFileSync(w.destAbs, transformed, 'utf8');
    written += 1;
  }

  console.log(`\n${GREEN}✔ Copied ${written} file(s)${skipped ? ` (${skipped} existing skipped; pass --overwrite to replace)` : ''}.${RESET}`);

  // Persist added screens into project uxigl.config.json so <ThemeProvider config={uxiglConfig} />
  // only exposes shells/screens installed in this project.
  const addedScreenIds = resolved
    .filter((r) => r.kind === 'screen')
    .map((r) => r.id);
  if (addedScreenIds.length > 0) {
    const configPath = path.join(cwd, 'uxigl.config.json');
    let cfg = {};
    if (fs.existsSync(configPath)) {
      try {
        cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      } catch {
        cfg = {};
      }
    }
    const prevScreens = Array.isArray(cfg.screens) ? cfg.screens : [];
    const nextScreens = Array.from(new Set([...prevScreens, ...addedScreenIds]));
    cfg.screens = nextScreens;
    fs.writeFileSync(configPath, `${JSON.stringify(cfg, null, 2)}\n`, 'utf8');
    console.log(`${GREEN}✔ Updated project manifest:${RESET} ${BOLD}${configPath}${RESET} (screens: ${nextScreens.join(', ')})`);
  }

  if (optionalPeers.size > 0) {
    console.log(`${YELLOW}ℹ Install required peers if missing:${RESET} npm install ${Array.from(optionalPeers).join(' ')}`);
  }

  return {
    resolved,
    files: plannedWrites,
    written,
    skipped,
    optionalPeers: Array.from(optionalPeers),
    dryRun: false,
  };
}
