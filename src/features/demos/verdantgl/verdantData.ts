import type {
  VerdantCalendarDay,
  VerdantDoctor,
  VerdantGlucosePoint,
  VerdantHeartRatePoint,
  VerdantMedicationItem,
  VerdantMoodOption,
  VerdantPatientProfile,
  VerdantSleepDay,
  VerdantTimeSlot,
} from './verdantTypes';

export const VERDANT_PATIENT: VerdantPatientProfile = {
  name: 'Arlo Santos',
  patientId: 'VD-20417',
  clinicName: 'Verdant Clinic',
  dateLabel: 'Sat · 19 Dec 2026',
  syncedAt: '08:40',
  initials: 'AS',
};

export const VERDANT_MOODS: readonly VerdantMoodOption[] = [
  {
    id: 'great',
    label: 'Great',
    subtitle: 'Love that. Six nights running above seven hours of sleep.',
  },
  {
    id: 'good',
    label: 'Good',
    subtitle: 'Steady rhythm today. Resting heart rate stays right in your target zone.',
  },
  {
    id: 'okay',
    label: 'Okay',
    subtitle: 'A calm afternoon walk and hydration check can give you a gentle lift.',
  },
  {
    id: 'low',
    label: 'Low',
    subtitle: 'Take it easy today. We highlighted your afternoon medication reminder.',
  },
  {
    id: 'rough',
    label: 'Rough',
    subtitle: 'Sorry to hear that. Consider booking a quick check-in with your care team.',
  },
];

export const VERDANT_HEART_RATE_DATA: readonly VerdantHeartRatePoint[] = [
  { label: '-60s', bpm: 68, barLevel: 38 },
  { label: '-55s', bpm: 84, barLevel: 76 },
  { label: '-50s', bpm: 62, barLevel: 28 },
  { label: '-45s', bpm: 78, barLevel: 64 },
  { label: '-40s', bpm: 72, barLevel: 50 },
  { label: '-35s', bpm: 82, barLevel: 74 },
  { label: '-30s', bpm: 69, barLevel: 44 },
  { label: '-25s', bpm: 77, barLevel: 62 },
  { label: '-20s', bpm: 76, barLevel: 58 },
  { label: '-15s', bpm: 83, barLevel: 72 },
  { label: '-10s', bpm: 80, barLevel: 66 },
  { label: '-5s', bpm: 71, barLevel: 46 },
  { label: 'now', bpm: 85, barLevel: 79 },
];

export const VERDANT_SLEEP_WEEKLY: readonly VerdantSleepDay[] = [
  { day: 'M', fullLabel: 'Monday', hours: 6.4 },
  { day: 'T', fullLabel: 'Tuesday', hours: 7.2 },
  { day: 'W', fullLabel: 'Wednesday', hours: 7.7 },
  { day: 'T', fullLabel: 'Thursday', hours: 5.9 },
  { day: 'F', fullLabel: 'Friday', hours: 6.9 },
  { day: 'S', fullLabel: 'Saturday', hours: 8.3, isPeak: true },
  { day: 'S', fullLabel: 'Sunday', hours: 7.4 },
];

export const VERDANT_GLUCOSE_TODAY: readonly VerdantGlucosePoint[] = [
  { time: '00:00', value: 84, low: 80, high: 91, inRange: true },
  { time: '02:00', value: 83, low: 79, high: 88, inRange: true },
  { time: '04:00', value: 94, low: 86, high: 104, inRange: true },
  { time: '05:30', value: 106, low: 92, high: 118, inRange: false },
  { time: '07:00', value: 88, low: 82, high: 95, inRange: true },
  { time: '09:00', value: 91, low: 84, high: 98, inRange: true },
  { time: '11:00', value: 86, low: 80, high: 93, inRange: true },
  { time: '12:30', value: 108, low: 94, high: 120, inRange: false },
  { time: '14:00', value: 95, low: 88, high: 101, inRange: true },
  { time: '16:00', value: 89, low: 82, high: 96, inRange: true },
  { time: '18:00', value: 92, low: 85, high: 99, inRange: true },
  { time: '20:00', value: 96, low: 88, high: 103, inRange: true },
];

export const VERDANT_INITIAL_MEDICATIONS: readonly VerdantMedicationItem[] = [
  {
    id: 'metoprolol',
    name: 'Metoprolol',
    dose: '25 mg',
    schedule: 'Once daily · with food',
    statusLabel: 'Taken 08:12',
    taken: true,
  },
  {
    id: 'vitamin-d3',
    name: 'Vitamin D3',
    dose: '1000 IU',
    schedule: 'Once daily · with breakfast',
    statusLabel: 'Taken 08:14',
    taken: true,
  },
  {
    id: 'omega-3',
    name: 'Omega-3',
    dose: '1 g',
    schedule: 'Once daily · after lunch',
    statusLabel: 'Due 13:00',
    taken: false,
  },
  {
    id: 'magnesium',
    name: 'Magnesium',
    dose: '200 mg',
    schedule: 'Before bed',
    statusLabel: 'Due 22:00',
    taken: false,
  },
];

export const VERDANT_DOCTORS: readonly VerdantDoctor[] = [
  {
    id: 'priya-raman',
    name: 'Dr. Priya Raman',
    specialty: 'Cardiology',
    patientsLabel: '+1.2k',
    experienceLabel: '14 yrs',
    rating: '4.9',
    reviewCount: 212,
    room: 'Room B-214',
    initials: 'PR',
    accentBg: 'linear-gradient(135deg, #c9e87e 0%, #7fb850 100%)',
  },
  {
    id: 'lucas-meyer',
    name: 'Dr. Lucas Meyer',
    specialty: 'Internal Medicine',
    patientsLabel: '+940',
    experienceLabel: '11 yrs',
    rating: '4.8',
    reviewCount: 168,
    room: 'Room A-108',
    initials: 'LM',
    accentBg: 'linear-gradient(135deg, #a7e3a8 0%, #4e9a62 100%)',
  },
  {
    id: 'selin-kaya',
    name: 'Dr. Selin Kaya',
    specialty: 'Endocrinology',
    patientsLabel: '+1.5k',
    experienceLabel: '16 yrs',
    rating: '4.9',
    reviewCount: 274,
    room: 'Room C-305',
    initials: 'SK',
    accentBg: 'linear-gradient(135deg, #d8ef8b 0%, #6ba84f 100%)',
  },
];

export const VERDANT_WEEKDAYS: readonly string[] = [
  'Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa',
];

export const VERDANT_DEC_2026_DAYS: readonly VerdantCalendarDay[] = [
  { day: 29, status: 'muted' },
  { day: 30, status: 'muted' },
  { day: 1, status: 'closed' },
  { day: 2, status: 'closed' },
  { day: 3, status: 'closed' },
  { day: 4, status: 'closed' },
  { day: 5, status: 'closed' },
  { day: 6, status: 'closed' },
  { day: 7, status: 'closed' },
  { day: 8, status: 'closed' },
  { day: 9, status: 'closed' },
  { day: 10, status: 'closed' },
  { day: 11, status: 'closed' },
  { day: 12, status: 'closed' },
  { day: 13, status: 'closed' },
  { day: 14, status: 'closed' },
  { day: 15, status: 'closed' },
  { day: 16, status: 'closed' },
  { day: 17, status: 'closed' },
  { day: 18, status: 'closed' },
  { day: 19, status: 'available', isToday: true },
  { day: 20, status: 'closed' },
  { day: 21, status: 'available' },
  { day: 22, status: 'available' },
  { day: 23, status: 'available' },
  { day: 24, status: 'booked' },
  { day: 25, status: 'booked' },
  { day: 26, status: 'booked' },
  { day: 27, status: 'closed' },
  { day: 28, status: 'available' },
  { day: 29, status: 'available' },
  { day: 30, status: 'available' },
  { day: 31, status: 'available' },
  { day: 1, status: 'muted' },
  { day: 2, status: 'muted' },
];

export const VERDANT_TIME_SLOTS: readonly VerdantTimeSlot[] = [
  { time: '09:00', available: true },
  { time: '10:30', available: true },
  { time: '11:15', available: true },
  { time: '13:00', available: true },
  { time: '14:30', available: true },
  { time: '16:00', available: false },
];
