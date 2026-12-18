export type HavenDeskNavId =
  | 'overview'
  | 'buildings'
  | 'residents'
  | 'work-orders'
  | 'revenue'
  | 'documents'
  | 'team'
  | 'settings';

export type HavenDeskRangeId = '30d' | '90d' | '1y';

export type HavenDeskAccent = 'blue' | 'violet' | 'amber' | 'green';

export interface HavenDeskKpiItem {
  id: string;
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  accent: HavenDeskAccent;
  points: number[];
}

export interface RevenueMonthPoint {
  month: string;
  thisMonth: number;
  lastMonth: number;
}

export interface HavenDeskRangeData {
  id: HavenDeskRangeId;
  label: string;
  revenueTotal: string;
  revenueDelta: string;
  occupancyRate: number;
  occupancyDelta: string;
  kpis: HavenDeskKpiItem[];
  revenueSeries: RevenueMonthPoint[];
}

export type WorkOrderPriority = 'High' | 'Medium' | 'Low';
export type WorkOrderStatus = 'In Progress' | 'Pending' | 'Completed';

export interface WorkOrderItem {
  id: string;
  title: string;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  date: string;
  building: string;
}

export type AttentionTone = 'amber' | 'blue' | 'green' | 'red';

export interface AttentionItem {
  id: string;
  title: string;
  subtitle?: string;
  time: string;
  tone: AttentionTone;
}

export interface ActivityFeedItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  tone: AttentionTone;
  icon: 'check' | 'block' | 'rotate' | 'alert';
}
