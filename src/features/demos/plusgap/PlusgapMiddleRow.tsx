import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type {
  CounselingStage,
  PlusgapDeadline,
  PlusgapPlansSummary,
  PlusgapStudentCard,
} from './types';

export interface PlusgapMiddleRowProps {
  plans: PlusgapPlansSummary;
  deadlines: PlusgapDeadline[];
  students: PlusgapStudentCard[];
  activeStage: CounselingStage | 'all';
  showAllStudents: boolean;
  onSelectStage: (stage: CounselingStage | 'all') => void;
  onToggleShowAll: () => void;
  onSelectDeadline: (deadline: PlusgapDeadline) => void;
  onSelectStudent: (student: PlusgapStudentCard) => void;
}

const buildWavePaths = (points: number[]) => {
  const width = 320;
  const height = 74;
  const step = width / Math.max(points.length - 1, 1);
  const coords = points.map((v, i) => ({
    x: i * step,
    y: height - (v / 100) * (height - 14) - 6,
  }));

  let line = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const cx = (curr.x + next.x) / 2;
    line += ` C ${cx} ${curr.y}, ${cx} ${next.y}, ${next.x} ${next.y}`;
  }
  const area = `${line} L ${width} ${height} L 0 ${height} Z`;
  return { line, area };
};

export const PlusgapMiddleRow: React.FC<PlusgapMiddleRowProps> = ({
  plans,
  deadlines,
  students,
  activeStage,
  showAllStudents,
  onSelectStage,
  onToggleShowAll,
  onSelectDeadline,
  onSelectStudent,
}) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - plans.percent / 100);
  const { line, area } = buildWavePaths(plans.sparklinePoints);

  const visibleStudents = showAllStudents ? students : students.slice(0, 6);
  const hiddenCount = Math.max(0, students.length - 6);

  return (
    <section className="plusgap-grid-mid" aria-label="Plans, deadlines, and counseling board">
      {/* 1. PLANS OVERVIEW */}
      <article className="plusgap-card" style={{ justifyContent: 'space-between', paddingBottom: 0, overflow: 'hidden' }}>
        <div>
          <div className="plusgap-card-head">
            <h2 className="plusgap-card-title">Plans overview</h2>
            <span className="plusgap-pill plusgap-pill--positive">
              <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />
              {plans.statusLabel}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 10 }}>
            <svg width="104" height="104" viewBox="0 0 104 104" aria-label={`${plans.percent}% plans shared`}>
              <circle
                cx="52"
                cy="52"
                r={radius}
                fill="none"
                stroke="var(--pg-border)"
                strokeWidth="8.5"
              />
              <circle
                cx="52"
                cy="52"
                r={radius}
                fill="none"
                stroke="var(--pg-emerald)"
                strokeWidth="8.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 52 52)"
              />
              <text
                x="52"
                y="57"
                textAnchor="middle"
                fill="var(--pg-text)"
                fontSize="21"
                fontWeight="800"
              >
                {plans.percent}%
              </text>
            </svg>

            <div>
              <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.35 }}>
                {plans.sharedCount} of {plans.totalCount} families
              </div>
              <div style={{ fontSize: 13, color: 'var(--pg-muted)', marginTop: 3 }}>
                have a four-year plan shared
              </div>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 320 74"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{ width: 'calc(100% + 40px)', marginLeft: -20, height: 68, display: 'block', marginTop: 8 }}
        >
          <defs>
            <linearGradient id="pgWaveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22C57B" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#22C57B" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#pgWaveFill)" />
          <path d={line} fill="none" stroke="#22C57B" strokeWidth="2.2" />
        </svg>
      </article>

      {/* 2. UPCOMING DEADLINES (FEATURED DARK NAVY CARD) */}
      <article className="plusgap-card plusgap-deadlines-card">
        <div className="plusgap-card-head">
          <h2 className="plusgap-card-title" style={{ color: '#FFFFFF' }}>
            Upcoming deadlines
          </h2>
          <ArrowUpRight size={17} style={{ color: 'rgba(255,255,255,0.75)' }} aria-hidden="true" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, justifyContent: 'center' }}>
          {deadlines.map((d) => (
            <button
              key={d.id}
              type="button"
              className="plusgap-deadline-row"
              onClick={() => onSelectDeadline(d)}
            >
              <span className={`plusgap-date-badge plusgap-date-badge--${d.badgeTone}`}>
                <span>{d.month}</span>
                <span style={{ fontSize: 13.5, fontWeight: 800 }}>{d.day}</span>
              </span>
              <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>{d.title}</span>
            </button>
          ))}
        </div>
      </article>

      {/* 3. COUNSELING BOARD */}
      <article className="plusgap-card">
        <div className="plusgap-card-head" style={{ marginBottom: 8 }}>
          <h2 className="plusgap-card-title">Counseling board</h2>
          <ArrowUpRight size={17} style={{ color: 'var(--pg-muted)' }} aria-hidden="true" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14, fontSize: 12.5 }}>
          {(
            [
              { id: 'all', label: 'To call · 4' },
              { id: 'active', label: 'Active · 3' },
              { id: 'done', label: 'Done · 9' },
            ] as const
          ).map((tab) => {
            const isActive = activeStage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectStage(tab.id)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  padding: 0,
                  cursor: 'pointer',
                  fontSize: 12.5,
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--pg-text)' : 'var(--pg-muted)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="plusgap-student-grid" style={{ flex: 1 }}>
          {visibleStudents.map((student) => (
            <button
              key={student.id}
              type="button"
              className="plusgap-student-tile"
              onClick={() => onSelectStudent(student)}
            >
              {student.name}
            </button>
          ))}
        </div>

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={onToggleShowAll}
            style={{
              marginTop: 12,
              border: 'none',
              background: 'transparent',
              color: 'var(--pg-primary)',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              alignSelf: 'center',
            }}
          >
            {showAllStudents ? 'Show less' : `+ ${hiddenCount} more`}
          </button>
        )}
      </article>
    </section>
  );
};
