import type {
  SkilloraAssignment,
  SkilloraCalendarDay,
  SkilloraCurriculumItem,
  SkilloraNavItem,
  SkilloraNotification,
  SkilloraSessionEvent,
  SkilloraSprintTask,
  SkilloraTelemetryMetric,
  SkilloraTrackCategory,
} from './skilloraTypes';

export const SKILLORA_CATEGORIES: Array<{
  id: SkilloraTrackCategory;
  label: string;
}> = [
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'illustration', label: 'Illustration' },
  { id: 'typography', label: 'Typography' },
];

export const SKILLORA_NAV_ITEMS: SkilloraNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', section: 'learning', hasDot: true },
  { id: 'workspace', label: 'Workspace', section: 'learning' },
  { id: 'statistics', label: 'Statistics', section: 'learning', hasDot: true },
  { id: 'calendar', label: 'Calendar', section: 'learning', badgeCount: 2 },
  { id: 'contacts', label: 'Contacts', section: 'connect' },
  { id: 'notifications', label: 'Notifications', section: 'connect', badgeCount: 2 },
  { id: 'messages', label: 'Messages', section: 'connect' },
];

export const SKILLORA_CURRICULUM: SkilloraCurriculumItem[] = [
  {
    id: 'data-research',
    index: '01',
    title: 'Data Research',
    lessons: 6,
    mentor: 'M. Anderson',
    subtitle: 'Michael Anderson · Research Methods',
    trackLabel: 'Track 01 · 6 lessons',
    category: 'uiux',
    progressDone: 6,
    progressTotal: 6,
    streakDays: 12,
    avgScore: 8.6,
  },
  {
    id: 'graphic-design',
    index: '02',
    title: 'Graphic Design',
    lessons: 8,
    mentor: 'M. Anderson',
    subtitle: 'Michael Anderson · Brand Craft',
    trackLabel: 'Track 02 · 8 lessons',
    category: 'illustration',
    progressDone: 5,
    progressTotal: 8,
    streakDays: 12,
    avgScore: 8.4,
  },
  {
    id: 'app-design',
    index: '03',
    title: 'App Design',
    lessons: 10,
    mentor: 'M. Anderson',
    subtitle: 'Michael Anderson · Product Systems',
    trackLabel: 'Track 03 · 10 lessons',
    category: 'uiux',
    progressDone: 18,
    progressTotal: 29,
    streakDays: 12,
    avgScore: 8.2,
  },
  {
    id: 'strategy',
    index: '04',
    title: 'Strategy',
    lessons: 5,
    mentor: 'M. Anderson',
    subtitle: 'Michael Anderson · Design Ops',
    trackLabel: 'Track 04 · 5 lessons',
    category: 'typography',
    progressDone: 3,
    progressTotal: 5,
    streakDays: 12,
    avgScore: 8.9,
  },
];

export const SKILLORA_INITIAL_SPRINT_TASKS: SkilloraSprintTask[] = [
  { id: 't1', label: 'Primary monogram & grid', tag: '01 · Ratio', completed: true },
  { id: 't2', label: 'Monochrome brand lockups', tag: '02 · Lockups', completed: true },
  { id: 't3', label: 'Export final SVG kit', tag: '03 · Export', completed: false },
];

export const SKILLORA_TELEMETRY: SkilloraTelemetryMetric[] = [
  { id: 'marketing', label: 'Marketing', hours: '4.2h', percent: 90, tone: 'accent' },
  { id: 'typography', label: 'Typography', hours: '3.1h', percent: 60, tone: 'charcoal' },
  { id: 'colors', label: 'Colors', hours: '1.9h', percent: 30, tone: 'muted' },
];

export const SKILLORA_SPARKLINE_POINTS = [18, 22, 21, 30, 34, 32, 44, 52, 56, 68];

export const SKILLORA_CALENDAR_DAYS: SkilloraCalendarDay[] = [
  { key: '2026-04-13', weekday: 'M', dayNumber: 13 },
  { key: '2026-04-14', weekday: 'T', dayNumber: 14 },
  { key: '2026-04-15', weekday: 'W', dayNumber: 15, hasEvent: true },
  { key: '2026-04-16', weekday: 'T', dayNumber: 16 },
  { key: '2026-04-17', weekday: 'F', dayNumber: 17, hasEvent: true },
  { key: '2026-04-18', weekday: 'S', dayNumber: 18 },
  { key: '2026-04-19', weekday: 'S', dayNumber: 19 },
];

export const SKILLORA_EVENTS: SkilloraSessionEvent[] = [
  {
    id: 'ev1',
    dayKey: '2026-04-17',
    timeRange: '10:30',
    meta: '90m · Weekly',
    title: 'Team meeting',
  },
  {
    id: 'ev2',
    dayKey: '2026-04-17',
    timeRange: '12:30',
    meta: '60m · 1:1 Review',
    title: 'Meeting with supervisor',
  },
  {
    id: 'ev3',
    dayKey: '2026-04-17',
    timeRange: '16:00',
    meta: '45m · Invite',
    title: 'Board meeting',
    description: 'Review project progress and Q2 milestones with Ann.',
    isFeatured: true,
    rsvpTag: 'RSVP',
    avatars: ['DW', 'AN'],
  },
  {
    id: 'ev4',
    dayKey: '2026-04-15',
    timeRange: '14:00',
    meta: '60m · Workshop',
    title: 'Typography critique',
  },
  {
    id: 'ev5',
    dayKey: '2026-04-15',
    timeRange: '16:30',
    meta: '30m · Sync',
    title: 'Component handoff',
  },
];

export const SKILLORA_ASSIGNMENTS: SkilloraAssignment[] = [
  {
    id: 'a1',
    index: '01',
    title: 'Graphic Test',
    module: 'Visual Systems · Module 4',
    duration: '02 h 45 m',
    completion: 90,
    score: 8.9,
    due: '5 June',
    category: 'illustration',
    status: 'active',
  },
  {
    id: 'a2',
    index: '02',
    title: 'Marker Research Test',
    module: 'User Insights · Module 2',
    duration: '04 h 15 m',
    completion: 50,
    score: 7.2,
    due: '5 May',
    category: 'uiux',
    status: 'active',
  },
  {
    id: 'a3',
    index: '03',
    title: 'UI Prototyping Lab',
    module: 'Interaction · Module 3',
    duration: '01 h 50 m',
    completion: 75,
    score: 8.4,
    due: '18 May',
    category: 'typography',
    status: 'active',
  },
];

export const SKILLORA_INITIAL_NOTIFICATIONS: SkilloraNotification[] = [
  {
    id: 'n1',
    title: 'Product design meeting',
    subtitle: 'Wed, 20 Apr · Studio B',
    timeLabel: 'in 120m',
    isUnread: true,
  },
  {
    id: 'n2',
    title: 'Typography review ready',
    subtitle: 'Feedback from Ann',
    timeLabel: '2h ago',
    isUnread: true,
  },
];
