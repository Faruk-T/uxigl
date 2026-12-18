import React from 'react';
import {
  BarChart2,
  CalendarRange,
  LayoutGrid,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import type {
  ProjectAccent,
  TimelineDay,
  TimelineProjectItem,
} from './types';

export interface TaskFlowTimelineProps {
  projects: TimelineProjectItem[];
  days: TimelineDay[];
  selectedDayIdx: number;
  isDark: boolean;
  onSelectDay: (idx: number) => void;
  onSelectProjectBar: (project: TimelineProjectItem) => void;
  onViewAll: () => void;
}

const ACCENT_STYLES: Record<
  ProjectAccent,
  {
    iconBgLight: string;
    iconBgDark: string;
    barBgLight: string;
    barBgDark: string;
    color: string;
    textLight: string;
    textDark: string;
  }
> = {
  blue: {
    iconBgLight: '#DBEAFE',
    iconBgDark: 'rgba(37, 99, 235, 0.22)',
    barBgLight: '#BFDBFE',
    barBgDark: 'rgba(37, 99, 235, 0.32)',
    color: '#2563EB',
    textLight: '#1E3A8A',
    textDark: '#DBEAFE',
  },
  purple: {
    iconBgLight: '#EDE9FE',
    iconBgDark: 'rgba(124, 58, 237, 0.22)',
    barBgLight: '#D8B4FE',
    barBgDark: 'rgba(139, 92, 246, 0.34)',
    color: '#7C3AED',
    textLight: '#4C1D95',
    textDark: '#EDE9FE',
  },
  green: {
    iconBgLight: '#DCFCE7',
    iconBgDark: 'rgba(22, 163, 74, 0.22)',
    barBgLight: '#BBF7D0',
    barBgDark: 'rgba(34, 197, 94, 0.28)',
    color: '#16A34A',
    textLight: '#14532D',
    textDark: '#DCFCE7',
  },
  orange: {
    iconBgLight: '#FFEDD5',
    iconBgDark: 'rgba(234, 88, 12, 0.22)',
    barBgLight: '#FED7AA',
    barBgDark: 'rgba(249, 115, 22, 0.3)',
    color: '#EA580C',
    textLight: '#7C2D12',
    textDark: '#FFEDD5',
  },
};

const renderProjectIcon = (accent: ProjectAccent): React.ReactNode => {
  if (accent === 'purple') return <Smartphone size={17} aria-hidden="true" />;
  if (accent === 'green') return <BarChart2 size={17} aria-hidden="true" />;
  if (accent === 'orange') return <ShoppingBag size={17} aria-hidden="true" />;
  return <LayoutGrid size={17} aria-hidden="true" />;
};

export const TaskFlowTimeline: React.FC<TaskFlowTimelineProps> = ({
  projects,
  days,
  selectedDayIdx,
  isDark,
  onSelectDay,
  onSelectProjectBar,
  onViewAll,
}) => {
  const markerLeftPct = ((selectedDayIdx + 0.5) / 7) * 100;

  return (
    <section className="tflow-card" aria-label="Project Timeline">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <CalendarRange size={19} style={{ color: 'var(--tf-primary)' }} aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: 16.5, fontWeight: 700 }}>Project Timeline</h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', fontSize: 12.5 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--tf-muted)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E' }} />
            On Track
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--tf-muted)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B' }} />
            At Risk
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--tf-muted)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} />
            Overdue
          </span>
          <button
            type="button"
            onClick={onViewAll}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--tf-primary)',
              fontWeight: 700,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            View All →
          </button>
        </div>
      </div>

      <div className="tflow-timeline-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 58 }}>
          {projects.map((proj) => {
            const st = ACCENT_STYLES[proj.accent];
            return (
              <div key={proj.id} className="tflow-proj-row">
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    background: isDark ? st.iconBgDark : st.iconBgLight,
                    color: st.color,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {renderProjectIcon(proj.accent)}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {proj.name}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--tf-muted)' }}>{proj.category}</div>
                </div>
                <span
                  style={{
                    padding: '3px 8px',
                    borderRadius: 999,
                    fontSize: 11.5,
                    fontWeight: 700,
                    background: isDark ? st.iconBgDark : st.iconBgLight,
                    color: isDark ? st.textDark : st.color,
                  }}
                >
                  {proj.progress}%
                </span>
              </div>
            );
          })}
        </div>

        <div className="tflow-gantt-wrap">
          <div className="tflow-days-head">
            {days.map((d, idx) => {
              const active = idx === selectedDayIdx;
              return (
                <button
                  key={d.id}
                  type="button"
                  className={`tflow-day-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => onSelectDay(idx)}
                >
                  <span style={{ opacity: active ? 0.9 : 0.7 }}>{d.weekday}</span>
                  <strong style={{ fontSize: 13.5 }}>{d.date}</strong>
                </button>
              );
            })}
          </div>

          <div className="tflow-gantt-rows">
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${markerLeftPct}%`,
                borderLeft: '2px dashed rgba(37, 99, 235, 0.45)',
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />

            {projects.map((proj) => {
              const st = ACCENT_STYLES[proj.accent];
              const leftPct = (proj.startCol / 7) * 100;
              const widthPct = (proj.spanCols / 7) * 100;
              return (
                <div key={proj.id} className="tflow-gantt-lane">
                  <button
                    type="button"
                    className="tflow-gantt-bar"
                    onClick={() => onSelectProjectBar(proj)}
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      background: isDark ? st.barBgDark : st.barBgLight,
                      color: isDark ? st.textDark : st.textLight,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: st.color,
                        flexShrink: 0,
                      }}
                    />
                    <span>{proj.barLabel}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
