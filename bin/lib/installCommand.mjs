import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  MODULE_REGISTRY,
  PROFILE_REGISTRY,
  resolveInstallPlan,
} from './profiles.mjs';

const CYAN = '\x1b[36m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const BOLD = '\x1b[1m';
const DIM = '\x1b[2m';
const RESET = '\x1b[0m';

function splitCsv(value) {
  return String(value || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function parseInstallFlags(rawArgs) {
  let profile = 'core';
  const withModules = [];
  const withoutModules = [];
  let packageManager = null;
  let dryRun = false;
  let noScaffold = false;
  let outPath = null;

  for (let i = 0; i < rawArgs.length; i++) {
    const arg = rawArgs[i];
    if (arg === '--profile' || arg === '-p') {
      profile = rawArgs[++i] || 'core';
    } else if (arg.startsWith('--profile=')) {
      profile = arg.split('=')[1];
    } else if (arg === '--with' || arg === '--modules' || arg === '-m') {
      withModules.push(...splitCsv(rawArgs[++i]));
    } else if (arg.startsWith('--with=') || arg.startsWith('--modules=')) {
      withModules.push(...splitCsv(arg.split('=')[1]));
    } else if (arg === '--without') {
      withoutModules.push(...splitCsv(rawArgs[++i]));
    } else if (arg.startsWith('--without=')) {
      withoutModules.push(...splitCsv(arg.split('=')[1]));
    } else if (arg === '--pm') {
      packageManager = rawArgs[++i];
    } else if (arg.startsWith('--pm=')) {
      packageManager = arg.split('=')[1];
    } else if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--no-scaffold') {
      noScaffold = true;
    } else if (arg === '--out' || arg === '-o') {
      outPath = rawArgs[++i];
    } else if (arg.startsWith('--out=')) {
      outPath = arg.split('=')[1];
    }
  }

  return {
    profile,
    withModules,
    withoutModules,
    packageManager,
    dryRun,
    noScaffold,
    outPath,
  };
}

export function buildLandingStarterCode(componentName = 'UXILandingWorkspace') {
  return `import React from 'react';
import { ThemeProvider, ToastProvider } from 'truncgil-uxigl/core';
import { LandingGLTemplate } from 'truncgil-uxigl/landing';
import 'truncgil-uxigl/styles';

export function ${componentName}() {
  return (
    <ThemeProvider defaultMode="dark" defaultPalette="cupertino-blue" defaultRadius={12}>
      <ToastProvider>
        <LandingGLTemplate
          brandName="MyProduct"
          brandTagline="Powered by uxiGL"
          hero={{
            eyebrow: 'Yeni Nesil Platform',
            title: 'Hızlı, Modüler ve Ölçeklenebilir Ürün Deneyimi',
            subtitle:
              'Yalnızca landing modülü ile sıfır gereksiz bağımlılık — saniyeler içinde canlıya çıkın.',
            primaryCtaLabel: 'Ücretsiz Başla',
            secondaryCtaLabel: 'Canlı Demo',
          }}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}

export default ${componentName};
`;
}

export function printProfilesList() {
  console.log(`${BOLD}Available uxiGL Installation Profiles:${RESET}`);
  for (const [id, info] of Object.entries(PROFILE_REGISTRY)) {
    const plan = resolveInstallPlan({ profile: id });
    const extras = plan.optionalPackages.length
      ? `${DIM}(+ ${plan.optionalPackages.join(', ')})${RESET}`
      : `${GREEN}(zero optional peers)${RESET}`;
    console.log(`  ${CYAN}${id.padEnd(12)}${RESET} ${BOLD}${info.label}${RESET} ${extras}`);
    console.log(`  ${' '.repeat(12)} ${DIM}${info.description}${RESET}`);
  }

  console.log(`\n${BOLD}Available Add-On Modules (--with / add):${RESET}`);
  for (const [id, mod] of Object.entries(MODULE_REGISTRY)) {
    const pkgs = mod.packages.length ? `pkgs: ${mod.packages.join(', ')}` : 'no extra pkgs';
    console.log(`  ${CYAN}${id.padEnd(14)}${RESET} ${mod.subpath.padEnd(28)} ${DIM}(${pkgs})${RESET}`);
  }

  console.log(`\n${BOLD}Examples:${RESET}
  npx truncgil-uxigl install --profile=landing
  npx truncgil-uxigl install --profile=saas --with=liquid-glass
  npx truncgil-uxigl install --profile=enterprise --without=fileman
  npx truncgil-uxigl add sheet fileman
`);
}

export function handleSmartInstall(rawArgs, { cwd = process.cwd() } = {}) {
  const opts = parseInstallFlags(rawArgs);
  const plan = resolveInstallPlan({
    profile: opts.profile,
    withModules: opts.withModules,
    withoutModules: opts.withoutModules,
    packageManager: opts.packageManager,
    cwd,
  });

  console.log(`${BOLD}uxiGL Smart Install Plan:${RESET}`);
  console.log(`  • Profile          : ${CYAN}${plan.profile}${RESET} (${plan.profileLabel})`);
  console.log(`  • Active Modules   : ${GREEN}${plan.modules.join(', ')}${RESET}`);
  console.log(`  • Subpath Imports  : ${plan.subpaths.join(', ')}`);
  console.log(`  • Packages         : ${YELLOW}${plan.packagesToInstall.join(' ')}${RESET}`);
  console.log(`  • Command          : ${BOLD}${plan.command.display}${RESET}\n`);

  const defaultShellsByProfile = {
    osgl: ['osgl', 'enterprisegl'],
    enterprise: ['enterprisegl'],
    saas: ['enterprisegl'],
    core: ['enterprisegl'],
    landing: [],
  };

  const configPayload = {
    $schema: 'https://uxigl.truncgil.com/schemas/uxigl.config.json',
    profile: plan.profile,
    modules: plan.modules,
    subpaths: plan.subpaths,
    optionalPackages: plan.optionalPackages,
    ...(plan.profile !== 'full'
      ? { availableShells: defaultShellsByProfile[plan.profile] ?? ['enterprisegl'] }
      : {}),
    screens: [],
    packageManager: plan.packageManager,
  };

  if (opts.dryRun) {
    console.log(`${GREEN}✔ Dry-run complete. No packages were installed and no files were written.${RESET}`);
    console.log(`${DIM}uxigl.config.json preview:${RESET}\n${JSON.stringify(configPayload, null, 2)}\n`);
    return plan;
  }

  const res = spawnSync(plan.command.bin, plan.command.args, {
    cwd,
    stdio: 'inherit',
    shell: true,
  });

  if (res.status !== 0) {
    console.error(`${YELLOW}⚠ Package installation exited with code ${res.status}.${RESET}`);
    process.exit(res.status || 1);
  }

  const configPath = path.join(cwd, 'uxigl.config.json');
  fs.writeFileSync(configPath, `${JSON.stringify(configPayload, null, 2)}\n`, 'utf8');
  console.log(`${GREEN}✔ Saved modular manifest to:${RESET} ${BOLD}${configPath}${RESET}`);

  if (!opts.noScaffold && plan.profile === 'landing') {
    const targetFile = path.resolve(cwd, opts.outPath || 'src/components/UXILandingWorkspace.tsx');
    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, buildLandingStarterCode('UXILandingWorkspace'), 'utf8');
    console.log(`${GREEN}✔ Created landing page starter at:${RESET} ${BOLD}${targetFile}${RESET}`);
  }

  return plan;
}

export function handleAddModules(rawArgs, { cwd = process.cwd() } = {}) {
  const positionalModules = rawArgs.filter((a) => !a.startsWith('-'));
  const flags = rawArgs.filter((a) => a.startsWith('-'));

  if (positionalModules.length === 0) {
    console.error(`${YELLOW}⚠ Specify at least one module to add, e.g.:${RESET}\n  npx truncgil-uxigl add sheet fileman liquid-glass`);
    process.exit(1);
  }

  const configPath = path.join(cwd, 'uxigl.config.json');
  let existingProfile = 'core';
  let existingModules = [];
  if (fs.existsSync(configPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (cfg.profile) existingProfile = cfg.profile;
      if (Array.isArray(cfg.modules)) existingModules = cfg.modules;
    } catch {
      // ignore malformed existing config
    }
  }

  const mergedWith = Array.from(new Set([...existingModules, ...positionalModules]));
  return handleSmartInstall(
    ['--profile', existingProfile, '--with', mergedWith.join(','), '--no-scaffold', ...flags],
    { cwd },
  );
}
