export type TaskFlowNavId =
  | 'dashboard'
  | 'projects'
  | 'tasks'
  | 'calendar'
  | 'analytics'
  | 'messages'
  | 'settings'
  | 'team'
  | 'reports'
  | 'help'
  | 'upgrade';

export type TaskFlowWeekId = 'this-week' | 'next-week' | 'last-week';

export type ProjectAccent = 'blue' | 'purple' | 'green' | 'orange';

export interface TimelineDay {
  id: string;
  weekday: string;
  date: number;
}

export interface TimelineProjectItem {
  id: string;
  name: string;
  category: string;
  progress: number;
  accent: ProjectAccent;
  barLabel: string;
  /** 0-based start column (0 = Mon .. 6 = Sun) */
  startCol: number;
  /** Span in days (fractional allowed) */
  spanCols: number;
}

export interface UpcomingTaskItem {
  id: string;
  title: string;
  badgeLabel: string;
  badgeTone: 'high' | 'medium' | 'tomorrow';
  completed: boolean;
}

export interface TeamStatItem {
  id: string;
  value: string;
  label: string;
  tone: 'blue' | 'green' | 'purple' | 'emerald';
}

export interface ActivityFeedItem {
  id: string;
  actor: string;
  initials: string;
  action: string;
  timeAgo: string;
  dotColor: string;
  avatarBg: string;
}
