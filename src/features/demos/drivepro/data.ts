import type {
  AiQuickAction,
  DriveProKpiItem,
  DriveProPeriodId,
  DriveProSidebarId,
  DriveProTabId,
  FleetTimelinePoint,
  FleetVehicle,
  RentalBatch,
  UpcomingBooking,
} from './types';

export const DRIVEPRO_PERIODS: { id: DriveProPeriodId; label: string }[] = [
  { id: 'this-month', label: 'This Month' },
  { id: 'last-month', label: 'Last Month' },
  { id: 'this-quarter', label: 'This Quarter' },
  { id: 'this-year', label: 'This Year' },
];

export const DRIVEPRO_SIDEBAR_ITEMS: {
  id: DriveProSidebarId;
  label: string;
  badge?: string;
}[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'fleet', label: 'Fleet' },
  { id: 'bookings', label: 'Bookings', badge: '24' },
  { id: 'customers', label: 'Customers' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' },
];

export const DRIVEPRO_TOP_TABS: { id: DriveProTabId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'vehicles', label: 'Vehicles' },
  { id: 'revenue', label: 'Revenue' },
  { id: 'customers', label: 'Customers' },
  { id: 'maintenance', label: 'Maintenance' },
];

export const DRIVEPRO_KPIS_BY_PERIOD: Record<DriveProPeriodId, DriveProKpiItem[]> = {
  'this-month': [
    { id: 'rentals', label: 'Total Rentals', value: '1,240', trend: '+12.5%', icon: 'rentals' },
    { id: 'bookings', label: 'Active Bookings', value: '342', trend: '+8.3%', icon: 'bookings' },
    { id: 'revenue', label: 'Total Revenue', value: '$48,720', trend: '+14.1%', icon: 'revenue' },
    { id: 'cars', label: 'Available Cars', value: '86', trend: '+6.7%', icon: 'cars' },
  ],
  'last-month': [
    { id: 'rentals', label: 'Total Rentals', value: '1,102', trend: '+9.2%', icon: 'rentals' },
    { id: 'bookings', label: 'Active Bookings', value: '316', trend: '+5.4%', icon: 'bookings' },
    { id: 'revenue', label: 'Total Revenue', value: '$42,690', trend: '+11.0%', icon: 'revenue' },
    { id: 'cars', label: 'Available Cars', value: '81', trend: '+4.1%', icon: 'cars' },
  ],
  'this-quarter': [
    { id: 'rentals', label: 'Total Rentals', value: '3,580', trend: '+16.8%', icon: 'rentals' },
    { id: 'bookings', label: 'Active Bookings', value: '342', trend: '+8.3%', icon: 'bookings' },
    { id: 'revenue', label: 'Total Revenue', value: '$142,840', trend: '+18.4%', icon: 'revenue' },
    { id: 'cars', label: 'Available Cars', value: '86', trend: '+6.7%', icon: 'cars' },
  ],
  'this-year': [
    { id: 'rentals', label: 'Total Rentals', value: '14,190', trend: '+22.4%', icon: 'rentals' },
    { id: 'bookings', label: 'Active Bookings', value: '342', trend: '+8.3%', icon: 'bookings' },
    { id: 'revenue', label: 'Total Revenue', value: '$568,400', trend: '+24.7%', icon: 'revenue' },
    { id: 'cars', label: 'Available Cars', value: '86', trend: '+6.7%', icon: 'cars' },
  ],
};

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'toyota-camry-2024',
    name: 'Toyota Camry',
    year: '2024',
    status: 'Available',
    dailyRate: 120,
    totalBookings: 248,
    trend: '+10%',
    imageSrc: '/demos/drivepro/toyota-camry-2024.png',
    imageAlt: 'Toyota Camry 2024 pearl white sedan',
  },
  {
    id: 'honda-accord-2024',
    name: 'Honda Accord',
    year: '2024',
    status: 'Available',
    dailyRate: 115,
    totalBookings: 214,
    trend: '+8%',
    imageSrc: '/demos/drivepro/honda-accord-2024.png',
    imageAlt: 'Honda Accord 2024 silver sedan',
  },
  {
    id: 'bmw-320i-2024',
    name: 'BMW 320i',
    year: '2024',
    status: 'Booked',
    dailyRate: 185,
    totalBookings: 176,
    trend: '+14%',
    imageSrc: '/demos/drivepro/bmw-320i-2024.png',
    imageAlt: 'BMW 320i 2024 alpine white sedan',
  },
];

export const FLEET_TIMELINE: FleetTimelinePoint[] = [
  { month: 'Apr', vehicleId: 'honda-accord-2024', bookingsDelta: -42, trend: '+5%' },
  { month: 'May', vehicleId: 'toyota-camry-2024', bookingsDelta: -30, trend: '+7%' },
  { month: 'Jun', vehicleId: 'bmw-320i-2024', bookingsDelta: -18, trend: '+11%' },
  { month: 'Jul', vehicleId: 'toyota-camry-2024', bookingsDelta: -12, trend: '+9%' },
  { month: 'Aug', vehicleId: 'honda-accord-2024', bookingsDelta: -6, trend: '+8%' },
  { month: 'Sep', vehicleId: 'bmw-320i-2024', bookingsDelta: -4, trend: '+12%' },
  { month: 'Oct', vehicleId: 'toyota-camry-2024', bookingsDelta: 0, trend: '+10%' },
];

export const RENTAL_BATCHES_BY_PERIOD: Record<DriveProPeriodId, RentalBatch[]> = {
  'this-month': [
    { id: 'RB-2025-010', cars: 12, amount: '$1,440', status: 'Completed' },
    { id: 'RB-2025-009', cars: 8, amount: '$960', status: 'Ongoing' },
    { id: 'RB-2025-008', cars: 10, amount: '$1,200', status: 'Pending' },
  ],
  'last-month': [
    { id: 'RB-2025-007', cars: 14, amount: '$1,680', status: 'Completed' },
    { id: 'RB-2025-006', cars: 9, amount: '$1,080', status: 'Completed' },
    { id: 'RB-2025-005', cars: 7, amount: '$840', status: 'Completed' },
  ],
  'this-quarter': [
    { id: 'RB-2025-010', cars: 12, amount: '$1,440', status: 'Completed' },
    { id: 'RB-2025-009', cars: 8, amount: '$960', status: 'Ongoing' },
    { id: 'RB-2025-007', cars: 14, amount: '$1,680', status: 'Completed' },
  ],
  'this-year': [
    { id: 'RB-2025-010', cars: 12, amount: '$1,440', status: 'Completed' },
    { id: 'RB-2025-009', cars: 8, amount: '$960', status: 'Ongoing' },
    { id: 'RB-2025-008', cars: 10, amount: '$1,200', status: 'Pending' },
  ],
};

export const UPCOMING_BOOKINGS: UpcomingBooking[] = [
  {
    id: 'bk-camry',
    vehicleId: 'toyota-camry-2024',
    vehicleLabel: 'Toyota Camry 2024',
    schedule: 'Mon, Oct 20 • 9:00 AM',
    status: 'Confirmed',
    imageSrc: '/demos/drivepro/toyota-camry-2024.png',
  },
  {
    id: 'bk-accord',
    vehicleId: 'honda-accord-2024',
    vehicleLabel: 'Honda Accord 2024',
    schedule: 'Mon, Oct 20 • 11:00 AM',
    status: 'Pending',
    imageSrc: '/demos/drivepro/honda-accord-2024.png',
  },
  {
    id: 'bk-bmw',
    vehicleId: 'bmw-320i-2024',
    vehicleLabel: 'BMW 320i 2024',
    schedule: 'Tue, Oct 21 • 10:00 AM',
    status: 'Scheduled',
    imageSrc: '/demos/drivepro/bmw-320i-2024.png',
  },
];

export const AI_QUICK_ACTIONS: AiQuickAction[] = [
  {
    id: 'bookings',
    label: 'View total bookings',
    response: '342 active bookings right now (+8.3% MoM). Toyota Camry 2024 leads with 248 bookings.',
  },
  {
    id: 'revenue',
    label: 'Check revenue',
    response: 'Monthly revenue reached $48,720 (+14.1%), averaging $142.45 per active booking.',
  },
  {
    id: 'fleet',
    label: 'Fleet status',
    response: '86 cars are currently available across 3 hubs; 94.2% fleet readiness with zero overdue returns.',
  },
  {
    id: 'maintenance',
    label: 'Schedule maintenance',
    response: '2 vehicles are due for 15,000 km inspection next Tuesday. Service bay slot reserved at 10:00 AM.',
  },
];
