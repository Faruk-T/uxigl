import React from 'react';
import { ArrowUpRight, Plus, SlidersHorizontal } from 'lucide-react';
import type { SkilloraAssignment } from './skilloraTypes';

export interface SkilloraAssignmentsProps {
  assignments: SkilloraAssignment[];
  highScoreOnly: boolean;
  onToggleFilter: () => void;
  onAddAssignment: () => void;
}

export const SkilloraAssignments: React.FC<SkilloraAssignmentsProps> = ({
  assignments,
  highScoreOnly,
  onToggleFilter,
  onAddAssignment,
}) => (
  <section className="skillora-card skillora-pad" aria-label="My assignments">
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
        flexWrap: 'wrap',
        marginBottom: 12,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>My Assignments</h2>
        <span style={{ fontSize: 12, color: 'var(--sk-text-soft)' }}>
          {assignments.length} active · Avg 8.2
        </span>
      </div>
      <div style={{ display: 'inline-flex', gap: 8 }}>
        <button
          type="button"
          className="skillora-btn skillora-btn--sm"
          aria-pressed={highScoreOnly}
          onClick={onToggleFilter}
          style={
            highScoreOnly
              ? { borderColor: 'var(--sk-accent)', color: 'var(--sk-accent)' }
              : undefined
          }
        >
          <SlidersHorizontal size={13} aria-hidden="true" />
          <span>{highScoreOnly ? 'Score ≥ 8.0' : 'Filter'}</span>
        </button>
        <button
          type="button"
          className="skillora-btn skillora-btn--primary skillora-btn--sm"
          onClick={onAddAssignment}
        >
          <Plus size={13} aria-hidden="true" />
          <span>Add</span>
        </button>
      </div>
    </div>

    <div className="skillora-table-wrap">
      <table className="skillora-table">
        <thead>
          <tr>
            <th>Deliverable</th>
            <th>Duration</th>
            <th>Completion</th>
            <th>Score</th>
            <th>Due</th>
          </tr>
        </thead>
        <tbody>
          {assignments.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', color: 'var(--sk-text-soft)' }}>
                No assignments match the current filter.
              </td>
            </tr>
          ) : (
            assignments.map((row) => (
              <tr key={row.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 11.5, color: 'var(--sk-text-soft)' }}>{row.index}</span>
                    <div>
                      <div style={{ fontWeight: 700 }}>{row.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--sk-text-muted)' }}>
                        {row.module}
                      </div>
                    </div>
                  </div>
                </td>
                <td style={{ color: 'var(--sk-text-muted)' }}>{row.duration}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 110 }}>
                    <div className="skillora-progress-track" style={{ flex: 1 }}>
                      <div
                        className="skillora-progress-fill"
                        style={{ width: `${row.completion}%` }}
                      />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{row.completion}%</span>
                  </div>
                </td>
                <td
                  style={{
                    fontWeight: 700,
                    color: row.score >= 8.5 ? 'var(--sk-accent)' : 'var(--sk-text)',
                  }}
                >
                  {row.score.toFixed(1)}
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ color: 'var(--sk-text-muted)' }}>{row.due}</span>
                    <ArrowUpRight size={13} style={{ color: 'var(--sk-text-soft)' }} aria-hidden="true" />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>

    <div
      className="skillora-streak-row"
      style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--sk-border)' }}
    >
      <span>Showing {assignments.length} active · Next deadline 5 May</span>
      <span style={{ color: 'var(--sk-accent)', fontWeight: 600 }}>View completed (9)</span>
    </div>
  </section>
);
