export type HaldenNavId =
  | 'overview'
  | 'rota'
  | 'pages'
  | 'swaps'
  | 'fairness'
  | 'team'
  | 'reports'
  | 'settings';

export type HaldenRotationId = 'platform' | 'payments' | 'mobile';

export type HaldenRangeId = '4w' | '12w' | 'quarter';

export interface HaldenEngineer {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  nights: number;
  afterSwapNights?: number;
  deltaLabel?: string;
}

export interface HaldenKpiCard {
  id: string;
  title: string;
  value: string;
  deltaHighlight: string;
  deltaTone: 'positive' | 'neutral';
  deltaSuffix: string;
  bars: number[];
  highlightLast?: boolean;
  fadeTrail?: boolean;
}

export interface HaldenWeekPoint {
  week: string;
  label: string;
  score: number;
  pages: number;
}

export interface HaldenNightPage {
  id: string;
  when: string;
  alert: string;
  service: string;
  engineerId: string;
  engineerName: string;
  ack: string;
}
