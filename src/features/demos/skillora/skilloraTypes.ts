export type SkilloraNavId =
  | 'dashboard'
  | 'workspace'
  | 'statistics'
  | 'calendar'
  | 'contacts'
  | 'notifications'
  | 'messages';

export type SkilloraTrackCategory = 'uiux' | 'illustration' | 'typography';

export type SkilloraRsvpStatus = 'pending' | 'accepted' | 'rescheduled';

export interface SkilloraNavItem {
  id: SkilloraNavId;
  label: string;
  section: 'learning' | 'connect';
  badgeCount?: number;
  hasDot?: boolean;
}

export interface SkilloraCurriculumItem {
  id: string;
  index: string;
  title: string;
  lessons: number;
  mentor: string;
  subtitle: string;
  trackLabel: string;
  category: SkilloraTrackCategory;
  progressDone: number;
  progressTotal: number;
  streakDays: number;
  avgScore: number;
}

export interface SkilloraSprintTask {
  id: string;
  label: string;
  tag: string;
  completed: boolean;
}

export interface SkilloraTelemetryMetric {
  id: string;
  label: string;
  hours: string;
  percent: number;
  tone: 'accent' | 'charcoal' | 'muted';
}

export interface SkilloraCalendarDay {
  key: string;
  weekday: string;
  dayNumber: number;
  hasEvent?: boolean;
}

export interface SkilloraSessionEvent {
  id: string;
  dayKey: string;
  timeRange: string;
  meta: string;
  title: string;
  description?: string;
  isFeatured?: boolean;
  rsvpTag?: string;
  avatars?: string[];
}

export interface SkilloraAssignment {
  id: string;
  index: string;
  title: string;
  module: string;
  duration: string;
  completion: number;
  score: number;
  due: string;
  category: SkilloraTrackCategory;
  status: 'active' | 'completed';
}

export interface SkilloraNotification {
  id: string;
  title: string;
  subtitle: string;
  timeLabel: string;
  isUnread?: boolean;
}
