import React, { useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './havendesk/havendesk.layout.css';
import './havendesk/havendesk.sidebar.css';
import './havendesk/havendesk.charts.css';
import './havendesk/havendesk.rail.css';
import {
  HAVENDESK_RANGES,
  INITIAL_WORK_ORDERS,
  NEED_ATTENTION_ITEMS,
  RECENT_ACTIVITY_ITEMS,
  REVIEW_REQUEST_ITEMS,
} from './havendesk/data';
import { HavenDeskSidebar } from './havendesk/HavenDeskSidebar';
import { HavenDeskKpiRow } from './havendesk/HavenDeskKpiRow';
import { HavenDeskAnalyticsRow } from './havendesk/HavenDeskAnalyticsRow';
import { HavenDeskWorkOrdersTable } from './havendesk/HavenDeskWorkOrdersTable';
import { HavenDeskRightRail } from './havendesk/HavenDeskRightRail';
import type {
  HavenDeskNavId,
  HavenDeskRangeId,
  WorkOrderItem,
  WorkOrderStatus,
} from './havendesk/types';

export interface HavenDeskGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
}

const NEXT_STATUS: Record<WorkOrderStatus, WorkOrderStatus> = {
  Pending: 'In Progress',
  'In Progress': 'Completed',
  Completed: 'Pending',
};

export const HavenDeskGLDemo: React.FC<HavenDeskGLDemoProps> = ({ onNavigate }) => {
  const { resolvedMode, toggleMode } = useTheme();
  const { notify } = useToast();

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

  const [activeNav, setActiveNav] = useState<HavenDeskNavId>('overview');
  const [rangeId, setRangeId] = useState<HavenDeskRangeId>('30d');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<string | null>('Jun');
  const [workOrders, setWorkOrders] = useState<WorkOrderItem[]>(INITIAL_WORK_ORDERS);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentRange =
    HAVENDESK_RANGES.find((r) => r.id === rangeId) ?? HAVENDESK_RANGES[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredOrders = useMemo(() => {
    if (!normalizedQuery) return workOrders;
    return workOrders.filter(
      (wo) =>
        wo.id.toLowerCase().includes(normalizedQuery) ||
        wo.title.toLowerCase().includes(normalizedQuery) ||
        wo.priority.toLowerCase().includes(normalizedQuery) ||
        wo.status.toLowerCase().includes(normalizedQuery) ||
        wo.building.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery, workOrders]);

  const handleCycleStatus = (order: WorkOrderItem) => {
    const nextStatus = NEXT_STATUS[order.status];
    setWorkOrders((prev) =>
      prev.map((wo) => (wo.id === order.id ? { ...wo, status: nextStatus } : wo))
    );
    notify({
      title: `${order.id} Updated`,
      description: `${order.title} moved to ${nextStatus}.`,
      tone: nextStatus === 'Completed' ? 'success' : 'info',
    });
  };

  return (
    <div
      className={`hdesk-root${isDark ? ' hdesk-root--dark' : ''}`}
      data-testid="havendesk-demo"
    >
      <div className="hdesk-shell">
        <HavenDeskSidebar
          activeNav={activeNav}
          mobileOpen={mobileOpen}
          onSelectNav={setActiveNav}
          onCloseMobile={() => setMobileOpen(false)}
          onBrandClick={() => onNavigate?.('landing', 'home')}
          onUpgrade={() =>
            notify({
              title: 'HavenDesk Pro',
              description: 'Unlock automated tenant billing, SLA alerts, and portfolio exports.',
              tone: 'info',
            })
          }
          onProfileClick={() =>
            notify({
              title: 'Adesina Muiz · Admin',
              description: 'Property Operations · HavenDesk Workspace',
              tone: 'info',
            })
          }
        />

        <main className="hdesk-main">
          <header className="hdesk-topbar">
            <div className="hdesk-topbar-left">
              <button
                type="button"
                className="hdesk-icon-btn hdesk-mobile-btn"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu size={17} aria-hidden="true" />
              </button>
              <label className="hdesk-search">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  aria-label="Search work orders and buildings"
                />
              </label>
            </div>

            <div className="hdesk-topbar-actions">
              <button
                type="button"
                className="hdesk-icon-btn"
                onClick={toggleMode}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="hdesk-icon-btn"
                onClick={() =>
                  notify({
                    title: '3 Unread Notifications',
                    description: 'Production access requested by deploy agent.',
                    tone: 'info',
                  })
                }
                aria-label="Notifications (3 unread)"
              >
                <Bell size={16} aria-hidden="true" />
                <span className="hdesk-notif-badge" aria-hidden="true">3</span>
              </button>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span className="hdesk-avatar" aria-hidden="true">AM</span>
                <ChevronDown size={14} style={{ color: 'var(--hd-muted)' }} aria-hidden="true" />
              </div>
            </div>
          </header>

          <div className="hdesk-body-grid">
            <div className="hdesk-center-col">
              <div className="hdesk-header-row">
                <div>
                  <h1>Overview</h1>
                  <p>Track your property operations and revenue at a glance.</p>
                </div>

                <label className="hdesk-range-select">
                  <Calendar size={15} style={{ color: 'var(--hd-muted)' }} aria-hidden="true" />
                  <select
                    value={rangeId}
                    onChange={(e) => setRangeId(e.target.value as HavenDeskRangeId)}
                    aria-label="Select date range"
                  >
                    {HAVENDESK_RANGES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <HavenDeskKpiRow items={currentRange.kpis} />

              <HavenDeskAnalyticsRow
                revenueSeries={currentRange.revenueSeries}
                revenueTotal={currentRange.revenueTotal}
                revenueDelta={currentRange.revenueDelta}
                occupancyRate={currentRange.occupancyRate}
                occupancyDelta={currentRange.occupancyDelta}
                selectedMonth={selectedMonth}
                isDark={isDark}
                onSelectMonth={(pt) => {
                  setSelectedMonth(pt.month);
                  notify({
                    title: `${pt.month} Revenue Breakdown`,
                    description: `This Month: $${pt.thisMonth.toFixed(1)}k · Last Month: $${pt.lastMonth.toFixed(1)}k`,
                    tone: 'info',
                  });
                }}
              />

              <HavenDeskWorkOrdersTable
                orders={filteredOrders}
                onCycleStatus={handleCycleStatus}
                onViewAll={() => setActiveNav('work-orders')}
              />
            </div>

            <HavenDeskRightRail
              attentionItems={NEED_ATTENTION_ITEMS}
              reviewItems={REVIEW_REQUEST_ITEMS}
              activityItems={RECENT_ACTIVITY_ITEMS}
              onViewAllAttention={() =>
                notify({
                  title: 'Attention Queue',
                  description: '3 pending approvals and 2 review requests open.',
                  tone: 'info',
                })
              }
              onViewAllActivity={() =>
                notify({
                  title: 'Activity Log',
                  description: 'Showing the latest 4 automated policy events.',
                  tone: 'info',
                })
              }
            />
          </div>
        </main>
      </div>
    </div>
  );
};
