import React, { useMemo, useState } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './drivepro/drivepro.css';
import {
  DRIVEPRO_KPIS_BY_PERIOD,
  DRIVEPRO_PERIODS,
  FLEET_TIMELINE,
  FLEET_VEHICLES,
  RENTAL_BATCHES_BY_PERIOD,
  UPCOMING_BOOKINGS,
} from './drivepro/data';
import { DriveProSidebar } from './drivepro/DriveProSidebar';
import { DriveProTopBar } from './drivepro/DriveProTopBar';
import { DriveProKpiStrip } from './drivepro/DriveProKpiStrip';
import { DriveProFleetCard } from './drivepro/DriveProFleetCard';
import { DriveProAiCard } from './drivepro/DriveProAiCard';
import { DriveProBottomGrid } from './drivepro/DriveProBottomGrid';
import type {
  DriveProPeriodId,
  DriveProSidebarId,
  DriveProTabId,
} from './drivepro/types';

export interface DriveProGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
}

const HEADING_MAP: Record<DriveProTabId, { title: string; subtitle: string }> = {
  overview: {
    title: 'Overview',
    subtitle: "Here's how your rental business is performing this month.",
  },
  bookings: {
    title: 'Bookings',
    subtitle: 'Track live reservations, pickups, and upcoming vehicle handovers.',
  },
  vehicles: {
    title: 'Vehicles',
    subtitle: 'Monitor fleet readiness, daily rental rates, and model utilization.',
  },
  revenue: {
    title: 'Revenue',
    subtitle: 'Review monthly rental batches, payouts, and yield growth.',
  },
  customers: {
    title: 'Customers',
    subtitle: 'Manage corporate accounts, repeat renters, and driver profiles.',
  },
  maintenance: {
    title: 'Maintenance',
    subtitle: 'Keep inspections, tire rotations, and service bays on schedule.',
  },
};

export const DriveProGLDemo: React.FC<DriveProGLDemoProps> = ({ onNavigate }) => {
  const { resolvedMode } = useTheme();
  const forcedTheme =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('theme')
      : null;
  const isDark =
    forcedTheme === 'dark'
      ? true
      : forcedTheme === 'light'
      ? false
      : resolvedMode === 'dark';
  const { notify } = useToast();
  const [activeNav, setActiveNav] = useState<DriveProSidebarId>('overview');
  const [activeTab, setActiveTab] = useState<DriveProTabId>('overview');
  const [period, setPeriod] = useState<DriveProPeriodId>('this-month');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMonth, setActiveMonth] = useState('Oct');
  const [selectedVehicleId, setSelectedVehicleId] = useState('toyota-camry-2024');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const periodLabel =
    DRIVEPRO_PERIODS.find((p) => p.id === period)?.label ?? 'This Month';

  const cyclePeriod = () => {
    const idx = DRIVEPRO_PERIODS.findIndex((p) => p.id === period);
    const next = DRIVEPRO_PERIODS[(idx + 1) % DRIVEPRO_PERIODS.length];
    setPeriod(next.id);
  };

  const handleSelectMonth = (month: string) => {
    setActiveMonth(month);
    const point = FLEET_TIMELINE.find((pt) => pt.month === month);
    if (point) setSelectedVehicleId(point.vehicleId);
  };

  const activeVehicle = useMemo(
    () =>
      FLEET_VEHICLES.find((v) => v.id === selectedVehicleId) ?? FLEET_VEHICLES[0],
    [selectedVehicleId]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredBatches = useMemo(() => {
    const base = RENTAL_BATCHES_BY_PERIOD[period];
    if (!normalizedQuery) return base;
    return base.filter(
      (b) =>
        b.id.toLowerCase().includes(normalizedQuery) ||
        b.status.toLowerCase().includes(normalizedQuery) ||
        b.amount.toLowerCase().includes(normalizedQuery)
    );
  }, [period, normalizedQuery]);

  const filteredBookings = useMemo(() => {
    if (!normalizedQuery) return UPCOMING_BOOKINGS;
    return UPCOMING_BOOKINGS.filter(
      (bk) =>
        bk.vehicleLabel.toLowerCase().includes(normalizedQuery) ||
        bk.status.toLowerCase().includes(normalizedQuery) ||
        bk.schedule.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const heading = HEADING_MAP[activeTab];

  return (
    <div
      className={`drivepro-root${isDark ? ' drivepro-root--dark' : ''}`}
      data-testid="drivepro-demo"
    >
      <div className="drivepro-shell">
        <DriveProSidebar
          activeNav={activeNav}
          mobileOpen={mobileMenuOpen}
          onSelectNav={(id) => {
            setActiveNav(id);
            if (id === 'overview' || id === 'bookings' || id === 'customers') {
              setActiveTab(id);
            } else if (id === 'fleet') {
              setActiveTab('vehicles');
            } else if (id === 'analytics' || id === 'reports') {
              setActiveTab('revenue');
            }
          }}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onUpgradeClick={() =>
            notify({
              title: 'DrivePro Pro Plan',
              description: 'Multi-branch telemetry, GPS tracking, and automated invoicing unlocked.',
              tone: 'primary',
            })
          }
          onBrandClick={() => onNavigate?.('landing', 'home')}
          onProfileClick={() =>
            notify({
              title: 'David Okafor — Admin',
              description: 'Active session in DrivePro Fleet HQ.',
              tone: 'info',
            })
          }
        />

        <main className="drivepro-main">
          <DriveProTopBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            period={period}
            onPeriodChange={setPeriod}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onNotificationClick={() =>
              notify({
                title: '2 Unread Fleet Alerts',
                description: 'Toyota Camry 2024 confirmed for 9:00 AM • Batch RB-2025-010 settled.',
                tone: 'info',
              })
            }
            onMoreClick={() =>
              notify({
                title: 'More Modules',
                description: 'Insurance Claims, Fuel Cards, and Branch Transfers are ready.',
                tone: 'info',
              })
            }
          />

          <div>
            <h1
              style={{
                margin: 0,
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: '-0.025em',
                color: 'var(--dp-text)',
              }}
            >
              {heading.title}
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--dp-muted)' }}>
              {heading.subtitle}
            </p>
          </div>

          <DriveProKpiStrip items={DRIVEPRO_KPIS_BY_PERIOD[period]} />

          <div className="drivepro-middle-grid">
            <DriveProFleetCard
              vehicle={activeVehicle}
              activeMonth={activeMonth}
              onSelectMonth={handleSelectMonth}
              onViewDetails={() =>
                notify({
                  title: `${activeVehicle.name} ${activeVehicle.year}`,
                  description: `Rate: $${activeVehicle.dailyRate}/day • Status: ${activeVehicle.status}`,
                  tone: 'info',
                })
              }
            />
            <DriveProAiCard />
          </div>

          <DriveProBottomGrid
            batches={filteredBatches}
            bookings={filteredBookings}
            selectedVehicleId={selectedVehicleId}
            periodLabel={periodLabel}
            onCyclePeriod={cyclePeriod}
            onSelectVehicle={(vehicleId) => setSelectedVehicleId(vehicleId)}
            onViewAllBookings={() => {
              setActiveTab('bookings');
              setActiveNav('bookings');
            }}
          />
        </main>
      </div>
    </div>
  );
};
