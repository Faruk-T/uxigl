export type DriveProSidebarId =
  | 'overview'
  | 'fleet'
  | 'bookings'
  | 'customers'
  | 'analytics'
  | 'reports'
  | 'settings';

export type DriveProTabId =
  | 'overview'
  | 'bookings'
  | 'vehicles'
  | 'revenue'
  | 'customers'
  | 'maintenance';

export type DriveProPeriodId =
  | 'this-month'
  | 'last-month'
  | 'this-quarter'
  | 'this-year';

export type DriveProKpiIconKind = 'rentals' | 'bookings' | 'revenue' | 'cars';

export interface DriveProKpiItem {
  id: string;
  label: string;
  value: string;
  trend: string;
  icon: DriveProKpiIconKind;
}

export interface FleetVehicle {
  id: string;
  name: string;
  year: string;
  status: 'Available' | 'Booked' | 'In Service';
  dailyRate: number;
  totalBookings: number;
  trend: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FleetTimelinePoint {
  month: string;
  vehicleId: string;
  bookingsDelta: number;
  trend: string;
}

export type BatchStatus = 'Completed' | 'Ongoing' | 'Pending';

export interface RentalBatch {
  id: string;
  cars: number;
  amount: string;
  status: BatchStatus;
}

export type BookingStatus = 'Confirmed' | 'Pending' | 'Scheduled';

export interface UpcomingBooking {
  id: string;
  vehicleId: string;
  vehicleLabel: string;
  schedule: string;
  status: BookingStatus;
  imageSrc: string;
}

export type AiQuickActionId = 'bookings' | 'revenue' | 'fleet' | 'maintenance';

export interface AiQuickAction {
  id: AiQuickActionId;
  label: string;
  response: string;
}
