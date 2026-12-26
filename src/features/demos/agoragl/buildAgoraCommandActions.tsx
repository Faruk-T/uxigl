import React from 'react';
import {
  FileCode2,
  GitCommitHorizontal,
  MessageSquare,
  Moon,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Sun,
  TerminalSquare,
  User,
} from 'lucide-react';
import type { CommandActionItem } from '../../../components/composites/CommandPalette/CommandPalette';
import type {
  AgoraAgent,
  AgoraDiffFile,
  AgoraFileNode,
  AgoraTabId,
  AgoraTerminalSession,
} from './agoraTypes';

export interface BuildAgoraCommandActionsParams {
  agents: readonly AgoraAgent[];
  sessions: readonly AgoraTerminalSession[];
  files: readonly AgoraFileNode[];
  diffFiles: readonly AgoraDiffFile[];
  isDark: boolean;
  isQualityMode: boolean;
  isStopped: boolean;
  bypassPermissions: boolean;
  onSelectAgent: (agentId: string) => void;
  onSelectTab: (tab: AgoraTabId) => void;
  onToggleTheme: () => void;
  onToggleQuality: () => void;
  onRestart: () => void;
  onToggleStop: () => void;
  onToggleBypass: () => void;
}

export function buildAgoraCommandActions({
  agents,
  sessions,
  files,
  diffFiles,
  isDark,
  isQualityMode,
  isStopped,
  bypassPermissions,
  onSelectAgent,
  onSelectTab,
  onToggleTheme,
  onToggleQuality,
  onRestart,
  onToggleStop,
  onToggleBypass,
}: BuildAgoraCommandActionsParams): CommandActionItem[] {
  const actions: CommandActionItem[] = [
    {
      id: 'tab-conversation',
      title: 'Conversation',
      subtitle: 'Pipeline adımları, transkriptler ve mesaj bestecisi',
      category: 'Görünüm',
      icon: <MessageSquare size={16} aria-hidden="true" />,
      shortcut: '1',
      onSelect: () => onSelectTab('conversation'),
    },
    {
      id: 'tab-terminal',
      title: 'Terminal',
      subtitle: 'Canlı kabuk oturumları ve etkileşimli komut satırı',
      category: 'Görünüm',
      icon: <TerminalSquare size={16} aria-hidden="true" />,
      shortcut: '2',
      onSelect: () => onSelectTab('terminal'),
    },
    {
      id: 'tab-files',
      title: 'Files',
      subtitle: 'Çalışma alanı dosyaları ve satır numaralı kaynak görüntüleyici',
      category: 'Görünüm',
      icon: <FileCode2 size={16} aria-hidden="true" />,
      shortcut: '3',
      onSelect: () => onSelectTab('files'),
    },
    {
      id: 'tab-changes',
      title: 'Changes',
      subtitle: 'Git diff, stage/unstage ve Unified / Split karşılaştırma',
      category: 'Görünüm',
      icon: <GitCommitHorizontal size={16} aria-hidden="true" />,
      shortcut: '4',
      onSelect: () => onSelectTab('changes'),
    },
    {
      id: 'act-restart',
      title: 'Restart Agent',
      subtitle: 'Seçili ajanı yeniden başlat ve mesh durumunu eşitle',
      category: 'Aksiyon',
      icon: <RotateCcw size={16} aria-hidden="true" />,
      onSelect: onRestart,
    },
    {
      id: 'act-stop',
      title: isStopped ? 'Start Agent' : 'Stop Agent',
      subtitle: isStopped ? 'Durdurulmuş ajanı tekrar çalıştır' : 'Aktif ajan yürütmesini durdur',
      category: 'Aksiyon',
      icon: isStopped ? (
        <Play size={16} aria-hidden="true" />
      ) : (
        <Square size={14} aria-hidden="true" />
      ),
      onSelect: onToggleStop,
    },
    {
      id: 'act-theme',
      title: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      subtitle: 'AgentMan arayüz temasını açık / koyu olarak değiştir',
      category: 'Tema',
      icon: isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />,
      onSelect: onToggleTheme,
    },
    {
      id: 'act-quality',
      title: isQualityMode ? 'Switch to Performance Mode' : 'Enable Quality Mode (Liquid Glass)',
      subtitle: isQualityMode
        ? 'Blur efektlerini kapatıp Performans moduna geç'
        : 'Ambient aurora ve Liquid Glass cam yüzeylerini aç',
      category: 'Mod',
      icon: <Sparkles size={16} aria-hidden="true" />,
      onSelect: onToggleQuality,
    },
    {
      id: 'act-bypass',
      title: bypassPermissions ? 'Disable Bypass Permissions' : 'Enable Bypass Permissions',
      subtitle: 'Ajan izin onay davranışını değiştir',
      category: 'Aksiyon',
      icon: <ShieldCheck size={16} aria-hidden="true" />,
      onSelect: onToggleBypass,
    },
  ];

  for (const agent of agents) {
    actions.push({
      id: `agent-${agent.id}`,
      title: agent.name,
      subtitle: `${agent.machine} / ${agent.folder} · ${agent.model} · ${agent.branch}`,
      category: agent.isLeader ? 'Leader Ajan' : 'Ajan',
      icon: <User size={16} color={agent.accentColor} aria-hidden="true" />,
      onSelect: () => {
        onSelectAgent(agent.id);
        onSelectTab('conversation');
      },
    });
  }

  for (const session of sessions) {
    actions.push({
      id: `shell-${session.id}`,
      title: session.name,
      subtitle: `${session.cwd} — ${session.command}`,
      category: 'Terminal',
      icon: <TerminalSquare size={15} aria-hidden="true" />,
      onSelect: () => onSelectTab('terminal'),
    });
  }

  for (const file of files) {
    actions.push({
      id: `file-${file.id}`,
      title: file.path,
      subtitle: `${file.language} · ${file.sizeLabel} · ${file.updatedAt}`,
      category: file.status ? `Dosya (${file.status})` : 'Dosya',
      icon: <FileCode2 size={15} aria-hidden="true" />,
      onSelect: () => onSelectTab('files'),
    });
  }

  for (const diff of diffFiles) {
    actions.push({
      id: `diff-${diff.id}`,
      title: diff.path,
      subtitle: `+${diff.additions} / -${diff.deletions} değişiklik`,
      category: `Diff (${diff.status})`,
      icon: <GitCommitHorizontal size={15} aria-hidden="true" />,
      onSelect: () => onSelectTab('changes'),
    });
  }

  return actions;
}
