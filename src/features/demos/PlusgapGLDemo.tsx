import React, { useMemo, useState } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './plusgap/plusgap.layout.css';
import './plusgap/plusgap.cards.css';
import {
  PLUSGAP_DEADLINES,
  PLUSGAP_SNAPSHOTS,
  PLUSGAP_STUDENTS,
} from './plusgap/data';
import { PlusgapSidebar } from './plusgap/PlusgapSidebar';
import { PlusgapTopBar } from './plusgap/PlusgapTopBar';
import { PlusgapKpiRow } from './plusgap/PlusgapKpiRow';
import { PlusgapMiddleRow } from './plusgap/PlusgapMiddleRow';
import { PlusgapBottomRow } from './plusgap/PlusgapBottomRow';
import type { CounselingStage, PlusgapNavId, PlusgapTermId } from './plusgap/types';

export interface PlusgapGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
}

export const PlusgapGLDemo: React.FC<PlusgapGLDemoProps> = ({ onNavigate }) => {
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

  const [activeNav, setActiveNav] = useState<PlusgapNavId>('overview');
  const [term, setTerm] = useState<PlusgapTermId>('fall-2026');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStage, setActiveStage] = useState<CounselingStage | 'all'>('all');
  const [showAllStudents, setShowAllStudents] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const snapshot = PLUSGAP_SNAPSHOTS[term];

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PLUSGAP_STUDENTS.filter((student) => {
      const stageMatch = activeStage === 'all' || student.stage === activeStage;
      const queryMatch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.note.toLowerCase().includes(query);
      return stageMatch && queryMatch;
    });
  }, [activeStage, searchQuery]);

  return (
    <div
      className={`plusgap-root${isDark ? ' plusgap-root--dark' : ''}`}
      data-testid="plusgap-demo"
    >
      <div className="plusgap-shell">
        <PlusgapSidebar
          activeNav={activeNav}
          officeSubtitle={snapshot.officeSubtitle}
          mobileOpen={mobileOpen}
          onSelectNav={(id) => {
            setActiveNav(id);
            notify({
              title: `Plusgap · ${id.replace('-', ' ')}`,
              description: `Switched aid office view (${snapshot.label}).`,
              tone: 'info',
            });
          }}
          onCloseMobile={() => setMobileOpen(false)}
          onBrandClick={() => onNavigate?.('landing', 'home')}
          onGetSupport={() =>
            notify({
              title: 'Plusgap Support Center',
              description: 'Live aid counselor desk is online · avg. response 3m.',
              tone: 'info',
            })
          }
          onProfileClick={() =>
            notify({
              title: 'David Okafor · Admin',
              description: 'Riverside University · Financial Aid Office',
              tone: 'info',
            })
          }
        />

        <main className="plusgap-main">
          <PlusgapTopBar
            searchQuery={searchQuery}
            term={term}
            isDark={isDark}
            onSearchChange={setSearchQuery}
            onTermChange={setTerm}
            onToggleMode={toggleMode}
            onOpenNotifications={() =>
              notify({
                title: '2 Unread Aid Alerts',
                description: 'Scholarship decisions due Jun 15 · 4 families awaiting callback.',
                tone: 'warning',
              })
            }
            onOpenMobileMenu={() => setMobileOpen(true)}
          />

          <PlusgapKpiRow items={snapshot.kpis} />

          <PlusgapMiddleRow
            plans={snapshot.plans}
            deadlines={PLUSGAP_DEADLINES}
            students={filteredStudents}
            activeStage={activeStage}
            showAllStudents={showAllStudents}
            onSelectStage={setActiveStage}
            onToggleShowAll={() => setShowAllStudents((prev) => !prev)}
            onSelectDeadline={(deadline) =>
              notify({
                title: `${deadline.month} ${deadline.day} — ${deadline.title}`,
                description: deadline.detail,
                tone: 'info',
              })
            }
            onSelectStudent={(student) =>
              notify({
                title: `${student.name} (${student.gapAmount} gap)`,
                description: student.note,
                tone: 'success',
              })
            }
          />

          <PlusgapBottomRow
            metrics={snapshot.retention}
            onInspectMetric={(metric) =>
              notify({
                title: `${metric.title}: ${metric.percentLabel}`,
                description: `${metric.subtitle} · ${metric.rightLabel}`,
                tone: metric.tone === 'coral' ? 'warning' : 'success',
              })
            }
          />
        </main>
      </div>
    </div>
  );
};
