import type { AgoraMachineOs } from './agoraTypes';

export interface AgoraOsMeta {
  id: AgoraMachineOs;
  label: string;
  materialIcon: string;
  accentColor: string;
  defaultName: string;
  subtitle: string;
}

export const AGORA_OS_OPTIONS: readonly AgoraOsMeta[] = [
  {
    id: 'ubuntu',
    label: 'Ubuntu',
    materialIcon: 'terminal',
    accentColor: '#F97316',
    defaultName: 'Ubuntu 24.04',
    subtitle: 'Linux LTS server',
  },
  {
    id: 'windows',
    label: 'Windows',
    materialIcon: 'desktop_windows',
    accentColor: '#38BDF8',
    defaultName: 'Windows Server',
    subtitle: 'Win64 workstation',
  },
  {
    id: 'macos',
    label: 'macOS',
    materialIcon: 'laptop_mac',
    accentColor: '#A78BFA',
    defaultName: 'macOS Studio',
    subtitle: 'Apple Silicon node',
  },
  {
    id: 'linux',
    label: 'Linux',
    materialIcon: 'dns',
    accentColor: '#22C55E',
    defaultName: 'Linux Edge',
    subtitle: 'Debian / Alpine host',
  },
  {
    id: 'docker',
    label: 'Docker',
    materialIcon: 'deployed_code',
    accentColor: '#6172FF',
    defaultName: 'Docker Swarm',
    subtitle: 'Container cluster',
  },
];

const OS_BY_ID = new Map<AgoraMachineOs, AgoraOsMeta>(
  AGORA_OS_OPTIONS.map((meta) => [meta.id, meta]),
);

export function getAgoraOsMeta(os?: AgoraMachineOs): AgoraOsMeta {
  if (os && OS_BY_ID.has(os)) {
    return OS_BY_ID.get(os)!;
  }
  return OS_BY_ID.get('ubuntu')!;
}

export const AGORA_APP_PRESETS = [
  'Trunçgil',
  'uxiGL',
  'SheetGL',
  'FileManGL',
  'dijiOS',
  'LivaCord',
] as const;

export const AGORA_MODEL_PRESETS = [
  'claude-opus-5-6',
  'gpt-6.1-sel',
  'gemini-4-neon',
] as const;
