import React, { useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  ChevronDown,
  Menu,
  Moon,
  Plus,
  Search,
  Sun,
} from 'lucide-react';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './taskflow/taskflow.layout.css';
import './taskflow/taskflow.cards.css';
import {
  INITIAL_TIMELINE_PROJECTS,
  INITIAL_UPCOMING_TASKS,
  RECENT_ACTIVITY_FEED,
  TASKFLOW_WEEKS,
  TEAM_OVERVIEW_STATS,
} from './taskflow/data';
import { TaskFlowSidebar } from './taskflow/TaskFlowSidebar';
import { TaskFlowTimeline } from './taskflow/TaskFlowTimeline';
import { TaskFlowBottomRow } from './taskflow/TaskFlowBottomRow';
import type {
  TaskFlowNavId,
  TaskFlowWeekId,
  TimelineProjectItem,
  UpcomingTaskItem,
} from './taskflow/types';

export interface TaskFlowGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
}

export const TaskFlowGLDemo: React.FC<TaskFlowGLDemoProps> = ({ onNavigate }) => {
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

  const [activeNav, setActiveNav] = useState<TaskFlowNavId>('dashboard');
  const [weekId, setWeekId] = useState<TaskFlowWeekId>('this-week');
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(3);
  const [searchQuery, setSearchQuery] = useState('');
  const [projects, setProjects] = useState<TimelineProjectItem[]>(INITIAL_TIMELINE_PROJECTS);
  const [tasks, setTasks] = useState<UpcomingTaskItem[]>(INITIAL_UPCOMING_TASKS);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentWeek =
    TASKFLOW_WEEKS.find((w) => w.id === weekId) ?? TASKFLOW_WEEKS[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    if (!normalizedQuery) return projects;
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.category.toLowerCase().includes(normalizedQuery) ||
        p.barLabel.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery, projects]);

  const filteredTasks = useMemo(() => {
    if (!normalizedQuery) return tasks;
    return tasks.filter((t) => t.title.toLowerCase().includes(normalizedQuery));
  }, [normalizedQuery, tasks]);

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleNewProject = () => {
    const newProj: TimelineProjectItem = {
      id: `proj-${Date.now()}`,
      name: `Sprint Launch #${projects.length + 1}`,
      category: 'Product Ops',
      progress: 25,
      accent: 'blue',
      barLabel: 'Kickoff',
      startCol: 0.4,
      spanCols: 2.2,
    };
    setProjects((prev) => [...prev, newProj]);
    notify({
      title: 'Project Created',
      description: `"${newProj.name}" added to Project Timeline.`,
      tone: 'success',
    });
  };

  return (
    <div
      className={`tflow-root${isDark ? ' tflow-root--dark' : ''}`}
      data-testid="taskflow-demo"
    >
      <div className="tflow-shell">
        <TaskFlowSidebar
          activeNav={activeNav}
          projectCount={projects.length + 2}
          mobileOpen={mobileOpen}
          onSelectNav={setActiveNav}
          onCloseMobile={() => setMobileOpen(false)}
          onBrandClick={() => onNavigate?.('landing', 'home')}
          onUpgrade={() =>
            notify({
              title: 'TaskFlow Pro',
              description: 'Unlimited Gantt timelines, workload balancing, and exports.',
              tone: 'info',
            })
          }
          onProfileClick={() =>
            notify({
              title: 'David Okafor · Admin',
              description: 'Product Operations · TaskFlow Workspace',
              tone: 'info',
            })
          }
        />

        <main className="tflow-main">
          <header className="tflow-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
              <button
                type="button"
                className="tflow-mobile-btn"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu size={17} aria-hidden="true" />
              </button>
              <label className="tflow-search">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects, tasks..."
                  aria-label="Search projects, tasks"
                />
              </label>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className="tflow-icon-btn"
                onClick={toggleMode}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="tflow-icon-btn"
                onClick={() =>
                  notify({
                    title: '2 New Notifications',
                    description: 'Sarah Johnson commented on Website Redesign.',
                    tone: 'info',
                  })
                }
                aria-label="Notifications (2 unread)"
              >
                <Bell size={16} aria-hidden="true" />
                <span className="tflow-notif-dot" aria-hidden="true">2</span>
              </button>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span className="tflow-avatar" aria-hidden="true">DO</span>
                <ChevronDown size={14} style={{ color: 'var(--tf-muted)' }} aria-hidden="true" />
              </div>
            </div>
          </header>

          <div className="tflow-greeting">
            <div>
              <h1>Good morning, David!</h1>
              <p>Let&apos;s make great progress today.</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <label className="tflow-week-select">
                <Calendar size={15} style={{ color: 'var(--tf-muted)' }} aria-hidden="true" />
                <select
                  value={weekId}
                  onChange={(e) => setWeekId(e.target.value as TaskFlowWeekId)}
                  aria-label="Select timeline week"
                >
                  {TASKFLOW_WEEKS.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.label}
                    </option>
                  ))}
                </select>
              </label>

              <button type="button" className="tflow-btn-primary" onClick={handleNewProject}>
                <Plus size={15} aria-hidden="true" />
                <span>New Project</span>
              </button>
            </div>
          </div>

          <TaskFlowTimeline
            projects={filteredProjects}
            days={currentWeek.days}
            selectedDayIdx={selectedDayIdx}
            isDark={isDark}
            onSelectDay={setSelectedDayIdx}
            onSelectProjectBar={(proj) =>
              notify({
                title: `${proj.name} · ${proj.barLabel}`,
                description: `${proj.category} — ${proj.progress}% complete`,
                tone: 'info',
              })
            }
            onViewAll={() => setActiveNav('projects')}
          />

          <TaskFlowBottomRow
            tasks={filteredTasks}
            stats={TEAM_OVERVIEW_STATS}
            activities={RECENT_ACTIVITY_FEED}
            isDark={isDark}
            onToggleTask={handleToggleTask}
            onViewAllTasks={() => setActiveNav('tasks')}
            onViewAllActivity={() => setActiveNav('analytics')}
          />
        </main>
      </div>
    </div>
  );
};
