import React from 'react';
import { SKILLORA_SPARKLINE_POINTS, SKILLORA_TELEMETRY } from './skilloraData';

export const SkilloraTelemetryCard: React.FC = () => {
  const max = Math.max(...SKILLORA_SPARKLINE_POINTS);
  const points = SKILLORA_SPARKLINE_POINTS.map((v, i) => {
    const x = (i / (SKILLORA_SPARKLINE_POINTS.length - 1)) * 100;
    const y = 26 - (v / max) * 22;
    return `${x},${y}`;
  }).join(' ');

  return (
    <section className="skillora-card skillora-pad" aria-label="Skill telemetry">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--sk-text-muted)' }}>
            Skill Telemetry
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
            <span className="skillora-telemetry-val">90%</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--sk-accent)' }}>
              Marketing
            </span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--sk-accent)' }}>+18% wk</div>
          <svg
            viewBox="0 0 100 30"
            width="86"
            height="28"
            aria-hidden="true"
            style={{ display: 'block', marginTop: 4 }}
          >
            <polyline
              fill="none"
              stroke="var(--sk-accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          </svg>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 13, marginTop: 18 }}>
        {SKILLORA_TELEMETRY.map((m) => (
          <div key={m.id}>
            <div className="skillora-streak-row" style={{ marginBottom: 5 }}>
              <span style={{ fontWeight: 600, color: 'var(--sk-text)' }}>
                {m.label}{' '}
                <span style={{ fontWeight: 400, color: 'var(--sk-text-soft)' }}>{m.hours}</span>
              </span>
              <span
                style={{
                  fontWeight: 700,
                  color: m.tone === 'accent' ? 'var(--sk-accent)' : 'var(--sk-text-muted)',
                }}
              >
                {m.percent}%
              </span>
            </div>
            <div className="skillora-progress-track">
              <div
                className={`skillora-progress-fill ${
                  m.tone === 'charcoal'
                    ? 'skillora-progress-fill--charcoal'
                    : m.tone === 'muted'
                    ? 'skillora-progress-fill--muted'
                    : ''
                }`}
                style={{ width: `${m.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div
        className="skillora-streak-row"
        style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid var(--sk-border)' }}
      >
        <span>9.2 hrs logged this week</span>
        <strong style={{ color: 'var(--sk-text)' }}>4.2h in Marketing</strong>
      </div>
    </section>
  );
};
