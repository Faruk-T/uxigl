import type {
  ActivityFeedItem,
  TaskFlowWeekId,
  TeamStatItem,
  TimelineDay,
  TimelineProjectItem,
  UpcomingTaskItem,
} from './types';

export const TASKFLOW_WEEKS: { id: TaskFlowWeekId; label: string; days: TimelineDay[] }[] = [
  {
    id: 'this-week',
    label: 'This Week',
    days: [
      { id: 'd-mon', weekday: 'Mon', date: 12 },
      { id: 'd-tue', weekday: 'Tue', date: 13 },
      { id: 'd-wed', weekday: 'Wed', date: 14 },
      { id: 'd-thu', weekday: 'Thu', date: 15 },
      { id: 'd-fri', weekday: 'Fri', date: 16 },
      { id: 'd-sat', weekday: 'Sat', date: 17 },
      { id: 'd-sun', weekday: 'Sun', date: 18 },
    ],
  },
  {
    id: 'next-week',
    label: 'Next Week',
    days: [
      { id: 'd-mon', weekday: 'Mon', date: 19 },
      { id: 'd-tue', weekday: 'Tue', date: 20 },
      { id: 'd-wed', weekday: 'Wed', date: 21 },
      { id: 'd-thu', weekday: 'Thu', date: 22 },
      { id: 'd-fri', weekday: 'Fri', date: 23 },
      { id: 'd-sat', weekday: 'Sat', date: 24 },
      { id: 'd-sun', weekday: 'Sun', date: 25 },
    ],
  },
  {
    id: 'last-week',
    label: 'Last Week',
    days: [
      { id: 'd-mon', weekday: 'Mon', date: 5 },
      { id: 'd-tue', weekday: 'Tue', date: 6 },
      { id: 'd-wed', weekday: 'Wed', date: 7 },
      { id: 'd-thu', weekday: 'Thu', date: 8 },
      { id: 'd-fri', weekday: 'Fri', date: 9 },
      { id: 'd-sat', weekday: 'Sat', date: 10 },
      { id: 'd-sun', weekday: 'Sun', date: 11 },
    ],
  },
];

export const INITIAL_TIMELINE_PROJECTS: TimelineProjectItem[] = [
  {
    id: 'proj-web',
    name: 'Website Redesign',
    category: 'UI/UX Design',
    progress: 80,
    accent: 'blue',
    barLabel: 'Design Review',
    startCol: 0.12,
    spanCols: 2.25,
  },
  {
    id: 'proj-mobile',
    name: 'Mobile App',
    category: 'Development',
    progress: 65,
    accent: 'purple',
    barLabel: 'Development',
    startCol: 1.35,
    spanCols: 2.65,
  },
  {
    id: 'proj-marketing',
    name: 'Marketing Campaign',
    category: 'Digital Marketing',
    progress: 90,
    accent: 'green',
    barLabel: 'Content Creation',
    startCol: 3.05,
    spanCols: 3.15,
  },
  {
    id: 'proj-ecom',
    name: 'E-commerce Store',
    category: 'Online Store',
    progress: 45,
    accent: 'orange',
    barLabel: 'Testing',
    startCol: 4.85,
    spanCols: 2.05,
  },
];

export const INITIAL_UPCOMING_TASKS: UpcomingTaskItem[] = [
  {
    id: 't-1',
    title: 'Finalize homepage design',
    badgeLabel: 'Today • High',
    badgeTone: 'high',
    completed: false,
  },
  {
    id: 't-2',
    title: 'Review marketing plan',
    badgeLabel: 'Today • Medium',
    badgeTone: 'medium',
    completed: false,
  },
  {
    id: 't-3',
    title: 'Update product content',
    badgeLabel: 'Tomorrow',
    badgeTone: 'tomorrow',
    completed: false,
  },
  {
    id: 't-4',
    title: 'Fix UI bugs',
    badgeLabel: 'Tomorrow',
    badgeTone: 'tomorrow',
    completed: false,
  },
];

export const TEAM_OVERVIEW_STATS: TeamStatItem[] = [
  { id: 'members', value: '24', label: 'Total Members', tone: 'blue' },
  { id: 'active', value: '12', label: 'Active Today', tone: 'green' },
  { id: 'projects', value: '8', label: 'Projects', tone: 'purple' },
  { id: 'ontrack', value: '92%', label: 'On Track', tone: 'emerald' },
];

export const RECENT_ACTIVITY_FEED: ActivityFeedItem[] = [
  {
    id: 'a-1',
    actor: 'Sarah Johnson',
    initials: 'SJ',
    action: 'commented on Website Redesign',
    timeAgo: '2m ago',
    dotColor: '#2563EB',
    avatarBg: 'linear-gradient(135deg, #2563EB, #60A5FA)',
  },
  {
    id: 'a-2',
    actor: 'David Okafor',
    initials: 'DO',
    action: 'updated project status to In Progress',
    timeAgo: '10m ago',
    dotColor: '#22C55E',
    avatarBg: 'linear-gradient(135deg, #1E3A8A, #3B82F6)',
  },
  {
    id: 'a-3',
    actor: 'Emily Davis',
    initials: 'ED',
    action: 'created a new task for Marketing Campaign',
    timeAgo: '25m ago',
    dotColor: '#F59E0B',
    avatarBg: 'linear-gradient(135deg, #EA580C, #FBBF24)',
  },
];
