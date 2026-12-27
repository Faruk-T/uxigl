export type VerdantNavId =
  | 'overview'
  | 'calendar'
  | 'medication'
  | 'clinicians'
  | 'settings';

export type VerdantMoodId = 'great' | 'good' | 'okay' | 'low' | 'rough';

export type VerdantRangeKey = 'live' | '1h' | '24h';

export type VerdantSleepRangeKey = 'weekly' | 'monthly';

export type VerdantGlucoseRangeKey = 'today' | 'week';

export interface VerdantMoodOption {
  id: VerdantMoodId;
  label: string;
  subtitle: string;
}

export interface VerdantHeartRatePoint {
  label: string;
  bpm: number;
  barLevel: number;
}

export interface VerdantSleepDay {
  day: string;
  fullLabel: string;
  hours: number;
  isPeak?: boolean;
}

export interface VerdantGlucosePoint {
  time: string;
  value: number;
  low: number;
  high: number;
  inRange: boolean;
}

export interface VerdantMedicationItem {
  id: string;
  name: string;
  dose: string;
  schedule: string;
  statusLabel: string;
  taken: boolean;
}

export interface VerdantDoctor {
  id: string;
  name: string;
  specialty: string;
  patientsLabel: string;
  experienceLabel: string;
  rating: string;
  reviewCount: number;
  room: string;
  initials: string;
  accentBg: string;
}

export type VerdantCalendarDayStatus = 'available' | 'booked' | 'closed' | 'muted';

export interface VerdantCalendarDay {
  day: number;
  status: VerdantCalendarDayStatus;
  isToday?: boolean;
}

export interface VerdantTimeSlot {
  time: string;
  available: boolean;
}

export interface VerdantPatientProfile {
  name: string;
  patientId: string;
  clinicName: string;
  dateLabel: string;
  syncedAt: string;
  initials: string;
}
