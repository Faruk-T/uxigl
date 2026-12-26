#!/usr/bin/env node
/**
 * Autonomous Cypress E2E pipeline for uxiGL.
 * Starts Vite dev server if port 5173 is not already serving,
 * waits for readiness, runs Cypress specs in Chrome, and cleanly
 * shuts down any spawned server process tree on exit.
 *
 * Usage:
 *   node ./scripts/run-e2e-pipeline.mjs
 *   node ./scripts/run-e2e-pipeline.mjs --spec cypress/e2e/components-all-modes.cy.ts
 */
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

const BASE_URL = 'http://localhost:5273';
const IS_WIN = process.platform === 'win32';

async function isServerReady(url) {
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

async function waitForServer(url, timeoutMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (await isServerReady(url)) return true;
    await delay(400);
  }
  return false;
}

function killProcessTree(proc) {
  if (!proc || !proc.pid) return;
  try {
    if (IS_WIN) {
      spawn('taskkill', ['/pid', String(proc.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
    } else {
      proc.kill('SIGTERM');
    }
  } catch {
    // Best-effort cleanup
  }
}

function runCommand(cmd, args) {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, {
      stdio: 'inherit',
      shell: IS_WIN,
    });
    child.on('close', (code) => resolve(code ?? 1));
    child.on('error', () => resolve(1));
  });
}

async function main() {
  const extraArgs = process.argv.slice(2);
  let serverProc = null;
  let exitCode = 1;

  try {
    const alreadyRunning = await isServerReady(BASE_URL);
    if (!alreadyRunning) {
      console.log(`[e2e-pipeline] Starting Vite dev server on ${BASE_URL}...`);
      serverProc = spawn('npx', ['vite', '--port', '5273', '--strictPort'], {
        stdio: 'ignore',
        shell: IS_WIN,
      });
      const ready = await waitForServer(BASE_URL, 45000);
      if (!ready) {
        throw new Error(`Vite dev server did not become ready on ${BASE_URL} within 45s.`);
      }
      console.log('[e2e-pipeline] Vite dev server ready.');
    } else {
      console.log(`[e2e-pipeline] Reusing running server on ${BASE_URL}.`);
    }

    const cypressArgs = ['cypress', 'run', '--browser', 'chrome', ...extraArgs];
    console.log(`[e2e-pipeline] Running: npx ${cypressArgs.join(' ')}`);
    exitCode = await runCommand('npx', cypressArgs);
  } catch (err) {
    console.error('[e2e-pipeline] Error:', err);
    exitCode = 1;
  } finally {
    if (serverProc) {
      console.log('[e2e-pipeline] Stopping Vite dev server...');
      killProcessTree(serverProc);
      await delay(500);
    }
  }

  process.exit(exitCode);
}

main();
