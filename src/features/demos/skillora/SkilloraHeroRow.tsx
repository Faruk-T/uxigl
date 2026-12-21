import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SkilloraSpotlightArt } from './SkilloraSpotlightArt';
import type { SkilloraCurriculumItem } from './skilloraTypes';

export interface SkilloraHeroRowProps {
  items: SkilloraCurriculumItem[];
  selectedId: string;
  onSelectTrack: (id: string) => void;
  onResumeClick: (item: SkilloraCurriculumItem) => void;
}

export const SkilloraHeroRow: React.FC<SkilloraHeroRowProps> = ({
  items,
  selectedId,
  onSelectTrack,
  onResumeClick,
}) => {
  const active = items.find((i) => i.id === selectedId) ?? items[0];

  return (
    <section className="skillora-card skillora-hero-card" aria-label="Curriculum spotlight">
      <div className="skillora-hero-welcome">
        <div>
          <div className="skillora-eyebrow">
            <span>● Curated Studio</span>
            <span className="skillora-eyebrow-meta">Q2 · 29 lessons</span>
          </div>
          <p className="skillora-hero-sub" style={{ marginTop: 12 }}>
            Welcome back, Chris
          </p>
          <h1 className="skillora-hero-title">
            What will you <span>master today?</span>
          </h1>
          <p className="skillora-hero-sub" style={{ marginTop: 10 }}>
            Your active curriculum, paced around your 45-minute daily studio block.
          </p>
        </div>

        <div className="skillora-hero-metrics">
          <div>
            <div className="skillora-metric-label">Completed</div>
            <div className="skillora-metric-val">
              {active.progressDone} / {active.progressTotal}
            </div>
          </div>
          <div>
            <div className="skillora-metric-label">Focus streak</div>
            <div className="skillora-metric-val skillora-metric-val--accent">
              {active.streakDays} days
            </div>
          </div>
          <div>
            <div className="skillora-metric-label">Avg score</div>
            <div className="skillora-metric-val">{active.avgScore.toFixed(1)} / 10</div>
          </div>
        </div>

        <div className="skillora-pace-row">
          <span>
            Daily pace <strong>35</strong> / 45m
          </span>
          <div className="skillora-pace-dots" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <span
                key={i}
                className={`skillora-pace-dot ${i < 7 ? 'skillora-pace-dot--on' : ''}`}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="skillora-btn skillora-btn--primary skillora-btn--sm"
            onClick={() => onResumeClick(active)}
          >
            <span>Resume {active.title}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="skillora-btn skillora-btn--sm"
            style={{ border: 'none', color: 'var(--sk-accent)', background: 'transparent', padding: '0 4px' }}
            onClick={() => onSelectTrack(items[0].id)}
          >
            All {items.length} tracks
          </button>
        </div>
      </div>

      <div className="skillora-spotlight">
        <div className="skillora-spotlight-art">
          <div className="skillora-spotlight-badge-row">
            <span className="skillora-pill-chip">
              <span style={{ color: 'var(--sk-accent)', marginRight: 5 }}>●</span>
              {active.trackLabel}
            </span>
            <span className="skillora-pill-chip">Spotlight</span>
          </div>
          <SkilloraSpotlightArt />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>{active.title}</div>
            <div style={{ fontSize: 12, color: 'var(--sk-text-muted)' }}>{active.subtitle}</div>
          </div>
          <button
            type="button"
            className="skillora-icon-btn"
            style={{
              background: 'var(--sk-accent)',
              color: 'var(--sk-accent-text)',
              borderColor: 'var(--sk-accent)',
            }}
            aria-label={`Open ${active.title}`}
            onClick={() => onResumeClick(active)}
          >
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="skillora-curr-list" role="listbox" aria-label="Curriculum index">
        <div className="skillora-curr-head">
          <span>CURRICULUM INDEX</span>
          <span style={{ color: 'var(--sk-accent)' }}>0{items.length}</span>
        </div>
        {items.map((item) => {
          const isActive = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={isActive}
              className={`skillora-curr-item ${isActive ? 'skillora-curr-item--active' : ''}`}
              onClick={() => onSelectTrack(item.id)}
            >
              <span className="skillora-curr-idx">{item.index}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="skillora-curr-title">{item.title}</div>
                <div className="skillora-curr-meta">
                  {item.lessons} lessons · {item.mentor}
                </div>
              </div>
              {isActive && (
                <ArrowRight size={14} style={{ color: 'var(--sk-accent)' }} aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
