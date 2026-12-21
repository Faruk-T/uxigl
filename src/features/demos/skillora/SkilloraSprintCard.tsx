import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { SkilloraSprintTask } from './skilloraTypes';

export interface SkilloraSprintCardProps {
  tasks: SkilloraSprintTask[];
  onToggleTask: (id: string) => void;
  onContinue: () => void;
}

export const SkilloraSprintCard: React.FC<SkilloraSprintCardProps> = ({
  tasks,
  onToggleTask,
  onContinue,
}) => {
  const completedCount = tasks.filter((t) => t.completed).length;
  const percent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <section className="skillora-card skillora-pad" aria-label="Active sprint checklist">
      <div className="skillora-eyebrow" style={{ marginBottom: 6 }}>
        <span>● Logo Design · Active Sprint</span>
        <span style={{ textTransform: 'none', letterSpacing: 0 }}>Due Today</span>
      </div>
      <h2 style={{ margin: '0 0 12px', fontSize: 17, fontWeight: 700, letterSpacing: '-0.02em' }}>
        Create a digital logo for a small business
      </h2>

      <div>
        {tasks.map((task) => (
          <div
            key={task.id}
            role="checkbox"
            tabIndex={0}
            aria-checked={task.completed}
            className="skillora-task-row"
            onClick={() => onToggleTask(task.id)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                onToggleTask(task.id);
              }
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span
                className={`skillora-task-check ${
                  task.completed ? 'skillora-task-check--done' : ''
                }`}
                aria-hidden="true"
              >
                <Check size={11} strokeWidth={3} />
              </span>
              <span
                style={{
                  fontWeight: task.completed ? 600 : 500,
                  color: task.completed ? 'var(--sk-text)' : 'var(--sk-text-muted)',
                }}
              >
                {task.label}
              </span>
            </span>
            <span style={{ fontSize: 11.5, color: 'var(--sk-text-soft)' }}>{task.tag}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          marginTop: 14,
          paddingTop: 12,
          borderTop: '1px solid var(--sk-border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div className="skillora-avatar skillora-avatar--sm" aria-hidden="true">
            DW
          </div>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700 }}>David Wilson</div>
            <div style={{ fontSize: 11.5, color: 'var(--sk-text-muted)', fontVariantNumeric: 'tabular-nums' }}>
              {percent}% · {completedCount} of {tasks.length} complete
            </div>
          </div>
        </div>
        <button type="button" className="skillora-btn skillora-btn--primary skillora-btn--sm" onClick={onContinue}>
          <span>Continue</span>
          <ArrowRight size={13} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
