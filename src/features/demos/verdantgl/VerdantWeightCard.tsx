import React from 'react';

export interface VerdantWeightCardProps {
  weightKg: number;
  heightMeters?: number;
  onLogWeight: () => void;
}

const TICKS = [65, 66, 67, 68, 69, 70, 71, 72] as const;

export const VerdantWeightCard: React.FC<VerdantWeightCardProps> = ({
  weightKg,
  heightMeters = 1.78,
  onLogWeight,
}) => {
  const bmi = (weightKg / (heightMeters * heightMeters)).toFixed(1);
  const roundedKg = Math.round(weightKg);

  return (
    <article className="vg-card" aria-label="Weight balance">
      <div className="vg-card-head">
        <div>
          <h3 className="vg-card-title">Weight balance</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <span style={{ fontSize: '0.76rem', color: 'var(--vg-text-muted)' }}>
              BMI <strong style={{ color: 'var(--vg-text)' }}>{bmi}</strong>
            </span>
            <span className="vg-status-pill" style={{ marginTop: 0 }}>Healthy</span>
          </div>
        </div>
        <button type="button" className="vg-log-btn" onClick={onLogWeight}>
          + Log
        </button>
      </div>

      <svg viewBox="0 0 320 120" width="100%" height="114" role="img" aria-label={`Weight dial showing ${weightKg.toFixed(1)} kilograms`}>
        <path
          d="M 18 118 A 142 142 0 0 1 302 118"
          fill="none"
          stroke="var(--vg-border)"
          strokeWidth="1"
        />
        {Array.from({ length: 33 }).map((_, idx) => {
          const angleDeg = -64 + idx * 4;
          const rad = (angleDeg * Math.PI) / 180;
          const isMajor = idx % 4 === 0;
          const rOuter = 138;
          const rInner = isMajor ? 124 : 131;
          const x1 = 160 + Math.sin(rad) * rOuter;
          const y1 = 148 - Math.cos(rad) * rOuter;
          const x2 = 160 + Math.sin(rad) * rInner;
          const y2 = 148 - Math.cos(rad) * rInner;
          const isCenter = idx === 16;
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isCenter ? '#85c92b' : 'var(--vg-border-strong)'}
              strokeWidth={isCenter ? 2.5 : isMajor ? 1.5 : 1}
              strokeLinecap="round"
            />
          );
        })}

        {TICKS.map((kg, idx) => {
          const angleDeg = -56 + idx * 16;
          const rad = (angleDeg * Math.PI) / 180;
          const x = 160 + Math.sin(rad) * 102;
          const y = 148 - Math.cos(rad) * 102;
          const isActive = kg === roundedKg;
          return (
            <g key={kg} transform={`translate(${x}, ${y}) rotate(${angleDeg})`}>
              {isActive && (
                <rect x="-15" y="-17" width="30" height="30" rx="8" fill="var(--vg-lime)" />
              )}
              <text
                y="-1"
                textAnchor="middle"
                fontSize={isActive ? '12.5' : '11'}
                fontWeight={isActive ? 800 : 600}
                fill={isActive ? 'var(--vg-lime-ink)' : 'var(--vg-text-secondary)'}
              >
                {kg}
              </text>
              <text
                y="9"
                textAnchor="middle"
                fontSize="8"
                fill={isActive ? 'var(--vg-lime-ink)' : 'var(--vg-text-muted)'}
              >
                kg
              </text>
            </g>
          );
        })}

        <path d="M 88 120 A 78 78 0 0 1 232 120 Z" fill="var(--vg-pine)" />
        <text x="160" y="109" textAnchor="middle" fontSize="22" fontWeight="700" fill="#f3f7f0">
          {weightKg.toFixed(1)}
          <tspan fontSize="11" fontWeight="500" fill="rgba(235,245,232,0.72)"> kg</tspan>
        </text>
      </svg>
    </article>
  );
};
