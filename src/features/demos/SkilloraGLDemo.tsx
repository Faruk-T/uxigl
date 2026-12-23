import React, { useMemo, useState } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './skillora/skillora.theme.css';
import './skillora/skillora.layout.css';
import './skillora/skillora.widgets.css';
import {
  SKILLORA_ASSIGNMENTS,
  SKILLORA_CURRICULUM,
  SKILLORA_INITIAL_NOTIFICATIONS,
  SKILLORA_INITIAL_SPRINT_TASKS,
} from './skillora/skilloraData';
import { SkilloraSidebar } from './skillora/SkilloraSidebar';
import { SkilloraTopbar } from './skillora/SkilloraTopbar';
import { SkilloraHeroRow } from './skillora/SkilloraHeroRow';
import { SkilloraSprintCard } from './skillora/SkilloraSprintCard';
import { SkilloraTelemetryCard } from './skillora/SkilloraTelemetryCard';
import { SkilloraCalendarPanel } from './skillora/SkilloraCalendarPanel';
import { SkilloraAssignments } from './skillora/SkilloraAssignments';
import { SkilloraNotifications } from './skillora/SkilloraNotifications';
import type {
  SkilloraAssignment,
  SkilloraCurriculumItem,
  SkilloraNavId,
  SkilloraNotification,
  SkilloraRsvpStatus,
  SkilloraSprintTask,
  SkilloraTrackCategory,
} from './skillora/skilloraTypes';

export interface SkilloraGLDemoProps {
  /** Optional navigation callback when integrating into a host shell */
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  /** Optional custom curriculum items (defaults to built-in showcase data) */
  curriculum?: SkilloraCurriculumItem[];
  /** Optional custom sprint checklist tasks */
  initialSprintTasks?: SkilloraSprintTask[];
  /** Optional custom assignments table rows */
  assignments?: SkilloraAssignment[];
  /** Optional custom notifications list */
  initialNotifications?: SkilloraNotification[];
}

export const SkilloraGLDemo: React.FC<SkilloraGLDemoProps> = ({
  onNavigate,
  curriculum = SKILLORA_CURRICULUM,
  initialSprintTasks = SKILLORA_INITIAL_SPRINT_TASKS,
  assignments = SKILLORA_ASSIGNMENTS,
  initialNotifications = SKILLORA_INITIAL_NOTIFICATIONS,
}) => {
  const { resolvedMode, setMode } = useTheme();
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

  const [activeNav, setActiveNav] = useState<SkilloraNavId>('dashboard');
  const [activeCategory, setActiveCategory] = useState<SkilloraTrackCategory>('uiux');
  const [selectedTrackId, setSelectedTrackId] = useState<string>('app-design');
  const [searchQuery, setSearchQuery] = useState('');
  const [sprintTasks, setSprintTasks] = useState<SkilloraSprintTask[]>(
    initialSprintTasks
  );
  const [selectedDayKey, setSelectedDayKey] = useState<string>('2026-04-17');
  const [rsvpStatus, setRsvpStatus] = useState<SkilloraRsvpStatus>('pending');
  const [highScoreOnly, setHighScoreOnly] = useState(false);
  const [notifications, setNotifications] = useState<SkilloraNotification[]>(
    initialNotifications
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredAssignments = useMemo(() => {
    return assignments.filter((item) => {
      if (highScoreOnly && item.score < 8.0) return false;
      if (!normalizedQuery) return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.module.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [assignments, highScoreOnly, normalizedQuery]);

  const handleToggleTask = (id: string) => {
    setSprintTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleResume = (item: SkilloraCurriculumItem) => {
    notify({
      title: `Resuming ${item.title}`,
      description: item.subtitle,
      tone: 'primary',
      durationMs: 2800,
    });
  };

  const handleRsvpAction = (status: SkilloraRsvpStatus) => {
    setRsvpStatus(status);
    notify({
      title: status === 'accepted' ? 'Board meeting accepted' : 'Reschedule requested',
      description: 'Ann has been notified.',
      tone: status === 'accepted' ? 'success' : 'warning',
      durationMs: 2600,
    });
  };

  return (
    <div
      data-testid="skillora-demo"
      className={`skillora-root ${isDark ? 'skillora-root--dark' : ''}`}
    >
      <div className="skillora-shell">
        <SkilloraSidebar
          activeNav={activeNav}
          mobileOpen={mobileOpen}
          unreadNotifications={notifications.length}
          streakPercent={78}
          onSelectNav={(id) => {
            setActiveNav(id);
            onNavigate?.('demo-skillora', id);
          }}
          onCloseMobile={() => setMobileOpen(false)}
          onHelpClick={() =>
            notify({
              title: 'Help Center',
              description: '24/7 studio support team is online.',
              tone: 'info',
              durationMs: 2600,
            })
          }
        />

        <main className="skillora-main">
          <SkilloraTopbar
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            isDark={isDark}
            unreadNotifications={notifications.length}
            onSelectCategory={setActiveCategory}
            onSearchChange={setSearchQuery}
            onSetThemeMode={(mode) => setMode(mode)}
            onOpenMenu={() => setMobileOpen(true)}
            onAddBoard={() =>
              notify({
                title: 'New board created',
                description: 'Added to your active studio workspace.',
                tone: 'success',
                durationMs: 2600,
              })
            }
            onBellClick={() =>
              notify({
                title: `${notifications.length} unread notifications`,
                description: 'Check the Notifications panel on the right.',
                tone: 'info',
                durationMs: 2400,
              })
            }
          />

          <div className="skillora-content-grid">
            <div className="skillora-left-col">
              <SkilloraHeroRow
                items={curriculum}
                selectedId={selectedTrackId}
                onSelectTrack={setSelectedTrackId}
                onResumeClick={handleResume}
              />

              <div className="skillora-mid-row">
                <SkilloraSprintCard
                  tasks={sprintTasks}
                  onToggleTask={handleToggleTask}
                  onContinue={() =>
                    notify({
                      title: 'Sprint resumed',
                      description: 'Logo Design · Active Sprint',
                      tone: 'primary',
                      durationMs: 2400,
                    })
                  }
                />
                <SkilloraTelemetryCard />
              </div>

              <SkilloraAssignments
                assignments={filteredAssignments}
                highScoreOnly={highScoreOnly}
                onToggleFilter={() => setHighScoreOnly((prev) => !prev)}
                onAddAssignment={() =>
                  notify({
                    title: 'Assignment draft opened',
                    description: 'Ready to attach a deliverable.',
                    tone: 'info',
                    durationMs: 2400,
                  })
                }
              />
            </div>

            <aside className="skillora-right-col" aria-label="Schedule and alerts">
              <SkilloraCalendarPanel
                selectedDayKey={selectedDayKey}
                rsvpStatus={rsvpStatus}
                onSelectDay={setSelectedDayKey}
                onRsvpAction={handleRsvpAction}
              />
              <SkilloraNotifications
                items={notifications}
                onClearAll={() => setNotifications([])}
              />
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
};
