export type PlusgapNavId =
  | 'overview'
  | 'families'
  | 'options'
  | 'aid'
  | 'appeals'
  | 'reports'
  | 'family-portal'
  | 'leadership';

export type PlusgapTermId = 'fall-2026' | 'spring-2027' | 'fall-2025';

export type CounselingStage = 'to-call' | 'active' | 'done';

export interface PlusgapKpiItem {
  id: 'families-gap' | 'need-call' | 'total-gap';
  label: string;
  value: string;
  secondary?: string;
  pillText: string;
  pillTone: 'positive' | 'alert';
  iconTone: 'blue' | 'rose' | 'mint';
}

export interface PlusgapDeadline {
  id: string;
  month: string;
  day: string;
  title: string;
  badgeTone: 'peach' | 'sky' | 'indigo';
  detail: string;
}

export interface PlusgapStudentCard {
  id: string;
  name: string;
  stage: CounselingStage;
  gapAmount: string;
  note: string;
}

export interface PlusgapPlansSummary {
  percent: number;
  statusLabel: string;
  sharedCount: string;
  totalCount: string;
  sparklinePoints: number[];
}

export interface PlusgapRetentionMetric {
  id: 'returned' | 'enrolled' | 'at-risk';
  title: string;
  subtitle: string;
  percentLabel: string;
  fillRatio: number;
  leftLabel: string;
  rightLabel: string;
  tone: 'emerald' | 'coral';
}

export interface PlusgapTermSnapshot {
  id: PlusgapTermId;
  label: string;
  officeSubtitle: string;
  kpis: PlusgapKpiItem[];
  plans: PlusgapPlansSummary;
  retention: PlusgapRetentionMetric[];
}
