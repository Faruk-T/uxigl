import React from 'react';
import {
  Check,
  CheckCircle2,
  FolderKanban,
  TrendingUp,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import type {
  ActivityFeedItem,
  TeamStatItem,
  UpcomingTaskItem,
} from './types';

export interface TaskFlowBottomRowProps {
  tasks: UpcomingTaskItem[];
  stats: TeamStatItem[];
  activities: ActivityFeedItem[];
  isDark: boolean;
  onToggleTask: (id: string) => void;
  onViewAllTasks: () => void;
  onViewAllActivity: () => void;
}

const BADGE_STYLE: Record<
  UpcomingTaskItem['badgeTone'],
  { lightBg: string; darkBg: string; lightText: string; darkText: string }
> = {
  high: {
    lightBg: '#FEE2E2',
    darkBg: 'rgba(239, 68, 68, 0.18)',
    lightText: '#DC2626',
    darkText: '#FCA5A5',
  },
  medium: {
    lightBg: '#FEF3C7',
    darkBg: 'rgba(245, 158, 11, 0.18)',
    lightText: '#B45309',
    darkText: '#FCD34D',
  },
  tomorrow: {
    lightBg: '#E0ECFF',
    darkBg: 'rgba(59, 130, 246, 0.2)',
    lightText: '#2563EB',
    darkText: '#93C5FD',
  },
};

const STAT_ICON_STYLE: Record<
  TeamStatItem['tone'],
  { lightBg: string; darkBg: string; color: string }
> = {
  blue: { lightBg: '#DBEAFE', darkBg: 'rgba(37, 99, 235, 0.2)', color: '#2563EB' },
  green: { lightBg: '#DCFCE7', darkBg: 'rgba(22, 163, 74, 0.2)', color: '#16A34A' },
  purple: { lightBg: '#EDE9FE', darkBg: 'rgba(124, 58, 237, 0.2)', color: '#7C3AED' },
  emerald: { lightBg: '#D1FAE5', darkBg: 'rgba(16, 185, 129, 0.2)', color: '#059669' },
};

const renderStatIcon = (tone: TeamStatItem['tone']): React.ReactNode => {
  if (tone === 'green') return <UserCheck size={18} aria-hidden="true" />;
  if (tone === 'purple') return <FolderKanban size={18} aria-hidden="true" />;
  if (tone === 'emerald') return <TrendingUp size={18} aria-hidden="true" />;
  return <Users size={18} aria-hidden="true" />;
};

export const TaskFlowBottomRow: React.FC<TaskFlowBottomRowProps> = ({
  tasks,
  stats,
  activities,
  isDark,
  onToggleTask,
  onViewAllTasks,
  onViewAllActivity,
}) => (
  <section className="tflow-bottom-grid" aria-label="Tasks, team overview, and activity">
    {/* 1. UPCOMING TASKS */}
    <article className="tflow-card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CheckCircle2 size={18} style={{ color: 'var(--tf-primary)' }} aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>Upcoming Tasks</h2>
        </div>
        <button
          type="button"
          onClick={onViewAllTasks}
          style={{ border: 'none', background: 'transparent', color: 'var(--tf-primary)', fontWeight: 700, fontSize: 12.5, cursor: 'pointer' }}
        >
          View All →
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        {tasks.map((task) => {
          const st = BADGE_STYLE[task.badgeTone];
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => onToggleTask(task.id)}
              aria-pressed={task.completed}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '4px 0',
                border: 'none',
                background: 'transparent',
                color: 'var(--tf-text)',
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 19,
                  height: 19,
                  borderRadius: '50%',
                  border: task.completed ? 'none' : '1.8px solid var(--tf-border)',
                  background: task.completed ? 'var(--tf-primary)' : 'transparent',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {task.completed && <Check size={12} strokeWidth={3} />}
              </span>
              <span
                style={{
                  flex: 1,
                  fontSize: 13.5,
                  fontWeight: 500,
                  textDecoration: task.completed ? 'line-through' : 'none',
                  opacity: task.completed ? 0.55 : 1,
                }}
              >
                {task.title}
              </span>
              <span
                style={{
                  padding: '3px 9px',
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 700,
                  background: isDark ? st.darkBg : st.lightBg,
                  color: isDark ? st.darkText : st.lightText,
                  whiteSpace: 'nowrap',
                }}
              >
                {task.badgeLabel}
              </span>
            </button>
          );
        })}
      </div>
    </article>

    {/* 2. TEAM OVERVIEW */}
    <article className="tflow-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <Users size={18} style={{ color: 'var(--tf-primary)' }} aria-hidden="true" />
        <h2 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>Team Overview</h2>
      </div>

      <div className="tflow-stat-grid">
        {stats.map((stat) => {
          const st = STAT_ICON_STYLE[stat.tone];
          return (
            <div key={stat.id} className="tflow-stat-tile">
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  background: isDark ? st.darkBg : st.lightBg,
                  color: st.color,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {renderStatIcon(stat.tone)}
              </span>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.1 }}>{stat.value}</div>
                <div style={{ fontSize: 11.5, color: 'var(--tf-muted)', marginTop: 2 }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </article>

    {/* 3. RECENT ACTIVITY */}
    <article className="tflow-card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Zap size={17} style={{ color: 'var(--tf-primary)' }} aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>Recent Activity</h2>
        </div>
        <button
          type="button"
          onClick={onViewAllActivity}
          style={{ border: 'none', background: 'transparent', color: 'var(--tf-primary)', fontWeight: 700, fontSize: 12.5, cursor: 'pointer' }}
        >
          View All →
        </button>
      </div>

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 14, paddingLeft: 14 }}>
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 3.5,
            top: 8,
            bottom: 8,
            width: 1.5,
            background: 'var(--tf-border)',
          }}
        />
        {activities.map((item) => (
          <div key={item.id} style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: -14,
                top: 10,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: item.dotColor,
              }}
            />
            <span
              aria-hidden="true"
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: item.avatarBg,
                color: '#FFFFFF',
                fontSize: 11,
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {item.initials}
            </span>
            <div style={{ flex: 1, fontSize: 12.5, lineHeight: 1.4 }}>
              <strong>{item.actor}</strong>{' '}
              <span style={{ color: 'var(--tf-muted)' }}>{item.action}</span>
            </div>
            <span style={{ fontSize: 11.5, color: 'var(--tf-muted)', whiteSpace: 'nowrap' }}>
              {item.timeAgo}
            </span>
          </div>
        ))}
      </div>
    </article>
  </section>
);
