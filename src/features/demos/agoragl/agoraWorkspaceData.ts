import type {
  AgoraDiffFile,
  AgoraFileNode,
  AgoraTerminalSession,
} from './agoraTypes';

export const AGORA_TERMINAL_SESSIONS: AgoraTerminalSession[] = [
  {
    id: 'shell-1',
    name: 'shell-1 · web-mesh',
    command: 'npm run test:mesh --suite=web',
    status: 'running',
    cwd: '~/workspace/truncgil',
    lines: [
      { id: 'l1', time: '01:09:41', kind: 'command', text: '$ npm run test:mesh --suite=web' },
      { id: 'l2', time: '01:09:42', kind: 'info', text: '[mesh] connecting peers: blackview, AERO, gmktec-ubuntu' },
      { id: 'l3', time: '01:09:44', kind: 'success', text: '[ok] node handshake verified (protocol v2.4, latency 1.4ms)' },
      { id: 'l4', time: '01:09:47', kind: 'info', text: '[suite] running tests/web-mesh/acceptance.spec.ts (24 cases)' },
      { id: 'l5', time: '01:09:53', kind: 'success', text: '  PASS  syncs rule manifest across 3 machines (412ms)' },
      { id: 'l6', time: '01:09:56', kind: 'success', text: '  PASS  preserves leader election lock during reconnect (628ms)' },
      { id: 'l7', time: '01:10:01', kind: 'warning', text: '  WAIT  streaming transcripts from gmktec-ubuntu (agent-69)...' },
      { id: 'l8', time: '01:10:04', kind: 'dim', text: '  progress: 18/24 assertions completed · 0 failures' },
    ],
  },
  {
    id: 'shell-2',
    name: 'shell-2 · truncgil-mesh',
    command: 'truncgil-mesh sync --link',
    status: 'exit-0',
    cwd: '~/workspace/truncgil',
    lines: [
      { id: 'm1', time: '01:08:11', kind: 'command', text: '$ truncgil-mesh sync --link --leader orchestrator-305' },
      { id: 'm2', time: '01:08:12', kind: 'info', text: 'Resolving workspace links for SheetGL, Trunçgil, FileManGL, dijiOS, LivaCord, uxiGL...' },
      { id: 'm3', time: '01:08:14', kind: 'success', text: 'Linked 14 policy files (SHA-256 parity confirmed)' },
      { id: 'm4', time: '01:08:17', kind: 'success', text: 'Turn 34 checkpoint broadcast to 6 peer agents (exit code 0)' },
    ],
  },
  {
    id: 'shell-3',
    name: 'shell-3 · build-check',
    command: 'tsc --noEmit && vitest run',
    status: 'exit-0',
    cwd: '~/workspace/truncgil',
    lines: [
      { id: 'b1', time: '01:08:52', kind: 'command', text: '$ tsc --noEmit && vitest run' },
      { id: 'b2', time: '01:08:55', kind: 'success', text: 'tsc: 0 errors across 142 source files (3.2s)' },
      { id: 'b3', time: '01:09:04', kind: 'success', text: 'Test Files  38 passed (38)' },
      { id: 'b4', time: '01:09:04', kind: 'success', text: '     Tests  930 passed (930)' },
      { id: 'b5', time: '01:09:05', kind: 'dim', text: 'Duration  12.8s (exit code 0)' },
    ],
  },
];

export const AGORA_FILES: AgoraFileNode[] = [
  {
    id: 'sync-rules',
    path: 'src/mesh/syncRules.ts',
    name: 'syncRules.ts',
    folder: 'src/mesh',
    language: 'typescript',
    status: 'M',
    sizeLabel: '3.2 KB',
    updatedAt: '2m ago',
    content: `import { computeManifestHash, type MeshPeer } from './nodeTransport';

export interface SyncRuleManifest {
  revision: number;
  leaderId: string;
  rules: string[];
  digest: string;
}

export async function synchronizeMeshRules(
  leaderId: string,
  peers: readonly MeshPeer[],
  rules: string[],
): Promise<SyncRuleManifest> {
  const digest = computeManifestHash(rules);
  const manifest: SyncRuleManifest = {
    revision: 34,
    leaderId,
    rules,
    digest,
  };

  await Promise.all(
    peers.map((peer) => peer.pushManifest(manifest, { retryCount: 2 })),
  );

  return manifest;
}`,
  },
  {
    id: 'node-transport',
    path: 'src/mesh/nodeTransport.ts',
    name: 'nodeTransport.ts',
    folder: 'src/mesh',
    language: 'typescript',
    status: 'M',
    sizeLabel: '2.6 KB',
    updatedAt: '4m ago',
    content: `export interface MeshPeer {
  id: string;
  host: 'blackview' | 'AERO' | 'gmktec-ubuntu';
  latencyMs: number;
  pushManifest(payload: unknown, opts: { retryCount: number }): Promise<void>;
}

export function computeManifestHash(rules: readonly string[]): string {
  const joined = rules.join('|');
  let hash = 2166136261;
  for (let i = 0; i < joined.length; i += 1) {
    hash ^= joined.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return \`sha256:\${(hash >>> 0).toString(16).padStart(8, '0')}\`;
}`,
  },
  {
    id: 'orchestrator-agent',
    path: 'src/agents/orchestrator305.ts',
    name: 'orchestrator305.ts',
    folder: 'src/agents',
    language: 'typescript',
    status: 'A',
    sizeLabel: '1.8 KB',
    updatedAt: '1m ago',
    content: `export const ORCHESTRATOR_305_PROFILE = {
  id: 'orchestrator-305',
  role: 'leader',
  model: 'claude-opus-5-6',
  branch: 'main',
  contextWindow: 128_000,
  autoCompactThreshold: 0.04,
  permissions: {
    bypassPrompts: true,
    allowShellStreaming: true,
  },
} as const;`,
  },
  {
    id: 'acceptance-spec',
    path: 'tests/web-mesh/acceptance.spec.ts',
    name: 'acceptance.spec.ts',
    folder: 'tests/web-mesh',
    language: 'typescript',
    status: 'M',
    sizeLabel: '2.1 KB',
    updatedAt: 'Just now',
    content: `import { describe, it, expect } from 'vitest';
import { synchronizeMeshRules } from '../../src/mesh/syncRules';

describe('web-mesh acceptance', () => {
  it('records delivered transcript payload inside fake peers', async () => {
    const recorded: unknown[] = [];
    const peer = {
      id: 'agent-69',
      host: 'gmktec-ubuntu' as const,
      latencyMs: 1.4,
      async pushManifest(payload: unknown) {
        recorded.push(payload);
      },
    };

    const result = await synchronizeMeshRules('orchestrator-305', [peer], ['strict-ts']);
    expect(recorded).toHaveLength(1);
    expect(result.revision).toBe(34);
  });
});`,
  },
  {
    id: 'truncgil-config',
    path: 'truncgil.config.json',
    name: 'truncgil.config.json',
    folder: 'root',
    language: 'json',
    sizeLabel: '0.7 KB',
    updatedAt: '18m ago',
    content: `{
  "meshVersion": "2.4.0",
  "leader": "violet-305",
  "machines": ["AERO", "blackview", "gmktec-ubuntu"],
  "telemetry": {
    "autoCompactThreshold": 0.04,
    "sampleIntervalMs": 2000
  }
}`,
  },
];

export const AGORA_DIFF_FILES: AgoraDiffFile[] = [
  {
    id: 'diff-sync-rules',
    path: 'src/mesh/syncRules.ts',
    status: 'M',
    additions: 64,
    deletions: 11,
    hunks: [
      {
        id: 'h1',
        header: '@@ -12,11 +12,16 @@ export async function synchronizeMeshRules(',
        lines: [
          { type: 'context', oldLine: 12, newLine: 12, content: '  const digest = computeManifestHash(rules);' },
          { type: 'remove', oldLine: 13, content: '  const manifest = { revision: 33, leaderId, rules, digest };' },
          { type: 'add', newLine: 13, content: '  const manifest: SyncRuleManifest = {' },
          { type: 'add', newLine: 14, content: '    revision: 34,' },
          { type: 'add', newLine: 15, content: '    leaderId,' },
          { type: 'add', newLine: 16, content: '    rules,' },
          { type: 'add', newLine: 17, content: '    digest,' },
          { type: 'add', newLine: 18, content: '  };' },
          { type: 'context', oldLine: 14, newLine: 19, content: '  await Promise.all(' },
          { type: 'remove', oldLine: 15, content: '    peers.map((peer) => peer.pushManifest(manifest)),' },
          { type: 'add', newLine: 20, content: '    peers.map((peer) => peer.pushManifest(manifest, { retryCount: 2 })),' },
          { type: 'context', oldLine: 16, newLine: 21, content: '  );' },
        ],
      },
    ],
  },
  {
    id: 'diff-node-transport',
    path: 'src/mesh/nodeTransport.ts',
    status: 'M',
    additions: 32,
    deletions: 7,
    hunks: [
      {
        id: 'h2',
        header: '@@ -1,6 +1,7 @@ export interface MeshPeer {',
        lines: [
          { type: 'context', oldLine: 1, newLine: 1, content: 'export interface MeshPeer {' },
          { type: 'context', oldLine: 2, newLine: 2, content: '  id: string;' },
          { type: 'add', newLine: 3, content: "  host: 'blackview' | 'AERO' | 'gmktec-ubuntu';" },
          { type: 'context', oldLine: 3, newLine: 4, content: '  latencyMs: number;' },
          { type: 'remove', oldLine: 4, content: '  pushManifest(payload: unknown): Promise<void>;' },
          { type: 'add', newLine: 5, content: '  pushManifest(payload: unknown, opts: { retryCount: number }): Promise<void>;' },
          { type: 'context', oldLine: 5, newLine: 6, content: '}' },
        ],
      },
    ],
  },
  {
    id: 'diff-orchestrator-agent',
    path: 'src/agents/orchestrator305.ts',
    status: 'A',
    additions: 24,
    deletions: 0,
    hunks: [
      {
        id: 'h3',
        header: '@@ -0,0 +1,11 @@',
        lines: [
          { type: 'add', newLine: 1, content: 'export const ORCHESTRATOR_305_PROFILE = {' },
          { type: 'add', newLine: 2, content: "  id: 'orchestrator-305'," },
          { type: 'add', newLine: 3, content: "  role: 'leader'," },
          { type: 'add', newLine: 4, content: "  model: 'claude-opus-5-6'," },
          { type: 'add', newLine: 5, content: "  branch: 'main'," },
          { type: 'add', newLine: 6, content: '  contextWindow: 128_000,' },
          { type: 'add', newLine: 7, content: '  autoCompactThreshold: 0.04,' },
          { type: 'add', newLine: 8, content: '} as const;' },
        ],
      },
    ],
  },
  {
    id: 'diff-acceptance',
    path: 'tests/web-mesh/acceptance.spec.ts',
    status: 'M',
    additions: 28,
    deletions: 5,
    hunks: [
      {
        id: 'h4',
        header: '@@ -10,5 +10,9 @@ describe(\'web-mesh acceptance\', () => {',
        lines: [
          { type: 'context', oldLine: 10, newLine: 10, content: "    const result = await synchronizeMeshRules('orchestrator-305', [peer], ['strict-ts']);" },
          { type: 'remove', oldLine: 11, content: '    expect(result.revision).toBe(33);' },
          { type: 'add', newLine: 11, content: '    expect(recorded).toHaveLength(1);' },
          { type: 'add', newLine: 12, content: '    expect(result.revision).toBe(34);' },
          { type: 'context', oldLine: 12, newLine: 13, content: '  });' },
        ],
      },
    ],
  },
];
