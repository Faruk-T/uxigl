export type AgoraTabId = 'conversation' | 'terminal' | 'files' | 'changes';

export type AgoraStepTone = 'emerald' | 'teal' | 'violet' | 'amber' | 'slate';

export type AgoraStepIconName =
  | 'zap'
  | 'git-branch'
  | 'shield-check'
  | 'play'
  | 'archive'
  | 'terminal'
  | 'message';

export type AgoraAgentStatus = 'running' | 'idle' | 'queued' | 'stopped';

export interface AgoraPipelineStage {
  id: string;
  label: string;
  state: 'done' | 'running' | 'pending';
}

export interface AgoraStepCard {
  id: string;
  number: string;
  tone: AgoraStepTone;
  icon: AgoraStepIconName;
  title: string;
  timestamp: string;
  subtitle: string;
  logSnippet?: string;
  tooltipLabel?: string;
  tooltipTitle?: string;
  tooltipBody?: string;
  footerHint?: string;
  footerLoading?: boolean;
  extraMeta?: string;
  statusLabel: string;
  statusState: 'completed' | 'running' | 'queued';
}

export interface AgoraTelemetry {
  contextPercent: number;
  contextDetail: string;
  autoCompactPercent: number;
  autoCompactDetail: string;
  costTotal: string;
  costRate: string;
  costSparkline: readonly number[];
  tokensLabel: string;
  tokensRate: string;
  tokensPercent: number;
  cpuPercent: number;
  ramUsed: string;
  ramPercent: number;
  runningShells: number;
  uptime: string;
  resetLabel: string;
  totalCalls: string;
}

export interface AgoraAgent {
  id: string;
  name: string;
  shortNumber: string;
  model: string;
  folder: string;
  machine: string;
  accentColor: string;
  isLeader?: boolean;
  status: AgoraAgentStatus;
  branch: string;
  sharedCount: number;
  tokensUsedLabel: string;
  pipelineStages: AgoraPipelineStage[];
  steps: AgoraStepCard[];
  telemetry: AgoraTelemetry;
}

export interface AgoraFolderGroup {
  id: string;
  name: string;
  agents: AgoraAgent[];
}

export type AgoraMachineOs = 'windows' | 'ubuntu' | 'macos' | 'linux' | 'docker';

export interface AgoraMachineGroup {
  id: string;
  name: string;
  os?: AgoraMachineOs;
  badgeCount: string;
  folders: AgoraFolderGroup[];
}

export type AgoraTerminalLineKind =
  | 'command'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'dim';

export interface AgoraTerminalLine {
  id: string;
  time: string;
  kind: AgoraTerminalLineKind;
  text: string;
}

export interface AgoraTerminalSession {
  id: string;
  name: string;
  command: string;
  status: 'running' | 'exit-0' | 'idle';
  cwd: string;
  lines: AgoraTerminalLine[];
}

export interface AgoraFileNode {
  id: string;
  path: string;
  name: string;
  folder: string;
  language: string;
  status?: 'M' | 'A';
  sizeLabel: string;
  updatedAt: string;
  content: string;
}

export interface AgoraDiffLine {
  type: 'context' | 'add' | 'remove';
  oldLine?: number;
  newLine?: number;
  content: string;
}

export interface AgoraDiffHunk {
  id: string;
  header: string;
  lines: AgoraDiffLine[];
}

export interface AgoraDiffFile {
  id: string;
  path: string;
  status: 'M' | 'A';
  additions: number;
  deletions: number;
  hunks: AgoraDiffHunk[];
}
