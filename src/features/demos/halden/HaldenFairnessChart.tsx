import React, { useState } from 'react';
import { HALDEN_WEEKLY_SERIES } from './data';

export interface HaldenFairnessChartProps {
  swapApplied: boolean;
}

const CHART_W = 560;
const CHART_H = 190;
const PAD_L = 12;
const PAD_R = 44;
const PAD_T = 26;
const PAD_B = 28;

export const HaldenFairnessChart: React.FC<HaldenFairnessChartProps> = ({
  swapApplied,
}) => {
  const [activeIndex, setActiveIndex] = useState(HALDEN_WEEKLY_SERIES.length - 1);

  const series = HALDEN_WEEKLY_SERIES.map((pt, idx) =>
    idx === HALDEN_WEEKLY_SERIES.length - 1 && swapApplied
      ? { ...pt, score: 0.98 }
      : pt
  );

  const plotW = CHART_W - PAD_L - PAD_R;
  const plotH = CHART_H - PAD_T - PAD_B;
  const minY = 0.42;
  const maxY = 1.02;

  const toX = (i: number) => PAD_L + (i / (series.length - 1)) * plotW;
  const toY = (v: number) => PAD_T + ((maxY - v) / (maxY - minY)) * plotH;

  const points = series.map((pt, i) => ({
    ...pt,
    x: toX(i),
    y: toY(pt.score),
  }));

  // Smooth cubic Bezier path
  const linePath = points.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
    const prev = points[i - 1];
    const cx = ((prev.x + pt.x) / 2).toFixed(1);
    return `${acc} C ${cx} ${prev.y.toFixed(1)}, ${cx} ${pt.y.toFixed(1)}, ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
  }, '');

  const lastPt = points[points.length - 1];
  const firstPt = points[0];
  const areaPath = `${linePath} L ${lastPt.x.toFixed(1)} ${(CHART_H - PAD_B).toFixed(1)} L ${firstPt.x.toFixed(1)} ${(CHART_H - PAD_B).toFixed(1)} Z`;

  const activePt = points[activeIndex] ?? lastPt;
  const rotaOnX = toX(3.5);
  const currentScore = swapApplied ? '0.98' : '0.96';
  const currentDelta = swapApplied ? '+0.40' : '+0.38';

  const tooltipLeftPct = Math.min(72, Math.max(8, (activePt.x / CHART_W) * 100 - 19));

  return (
    <section className="halden-chart-card" aria-label="Fairness score 12 weeks">
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 14.5,
              fontWeight: 600,
              color: 'var(--hl-text)',
            }}
          >
            Fairness score, 12 weeks
          </h2>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 8,
              marginTop: 6,
            }}
          >
            <span
              style={{
                fontSize: 38,
                fontWeight: 400,
                letterSpacing: '-0.03em',
                color: 'var(--hl-text)',
                lineHeight: 1,
              }}
            >
              {currentScore}
            </span>
            <span style={{ fontSize: 12.5, color: 'var(--hl-muted)' }}>
              <strong style={{ color: 'var(--hl-green)', fontWeight: 600 }}>
                {currentDelta}
              </strong>{' '}
              since week 35
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: 8,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              fontSize: 11.5,
              color: 'var(--hl-muted)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span
                style={{
                  width: 12,
                  height: 2,
                  borderRadius: 99,
                  background: 'linear-gradient(90deg, var(--hl-lavender), var(--hl-orange))',
                }}
              />
              Score
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span
                style={{
                  width: 1,
                  height: 10,
                  borderLeft: '1.5px dashed var(--hl-muted)',
                }}
              />
              Rota change
            </span>
          </div>

          <span
            style={{
              padding: '3px 10px',
              borderRadius: 999,
              background: 'var(--hl-surface)',
              border: '1px solid var(--hl-border)',
              color: 'var(--hl-orange)',
              fontSize: 11.5,
              fontWeight: 600,
            }}
          >
            Even week
          </span>
        </div>
      </div>

      {/* Interactive SVG Area Chart */}
      <div style={{ position: 'relative', marginTop: 10 }}>
        {/* Halden rota on pill */}
        <span
          style={{
            position: 'absolute',
            left: `${(rotaOnX / CHART_W) * 100}%`,
            top: 0,
            transform: 'translateX(-50%)',
            background: 'var(--hl-surface)',
            border: '1px solid var(--hl-border)',
            borderRadius: 999,
            padding: '2px 9px',
            fontSize: 11,
            fontWeight: 500,
            color: 'var(--hl-text-secondary)',
            whiteSpace: 'nowrap',
            zIndex: 2,
          }}
        >
          Halden rota on
        </span>

        {/* Floating metric tooltip card */}
        <div
          style={{
            position: 'absolute',
            left: `${tooltipLeftPct}%`,
            top: 44,
            background: 'var(--hl-surface)',
            border: '1px solid var(--hl-border)',
            borderRadius: 14,
            padding: '10px 13px',
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
            minWidth: 112,
            zIndex: 3,
            pointerEvents: 'none',
          }}
          data-testid="halden-chart-tooltip"
        >
          <div style={{ fontSize: 11.5, color: 'var(--hl-muted)', marginBottom: 6 }}>
            {activePt.label}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 14,
              fontSize: 12.5,
              marginBottom: 3,
            }}
          >
            <span style={{ color: 'var(--hl-muted)' }}>Score</span>
            <strong style={{ color: 'var(--hl-text)' }}>{activePt.score.toFixed(2)}</strong>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 14,
              fontSize: 12.5,
            }}
          >
            <span style={{ color: 'var(--hl-muted)' }}>Pages</span>
            <strong style={{ color: 'var(--hl-text)' }}>{activePt.pages}</strong>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          width="100%"
          style={{ display: 'block', overflow: 'visible' }}
          role="img"
          aria-label={`Fairness score trend ending at ${currentScore}`}
        >
          <defs>
            <linearGradient id="haldenLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a89ce8" />
              <stop offset="58%" stopColor="#c995c4" />
              <stop offset="100%" stopColor="#e2834d" />
            </linearGradient>
            <linearGradient id="haldenAreaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a89ce8" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#e2834d" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#e2834d" stopOpacity="0.04" />
            </linearGradient>
          </defs>

          {/* Horizontal Y gridlines */}
          {[1.0, 0.8, 0.6].map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_L}
                  x2={CHART_W - PAD_R}
                  y1={y}
                  y2={y}
                  stroke="var(--hl-border-strong)"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
                <text
                  x={CHART_W - PAD_R + 10}
                  y={y + 4}
                  fontSize="10.5"
                  fill="var(--hl-muted)"
                >
                  {tick.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Rota change dashed line */}
          <line
            x1={rotaOnX}
            x2={rotaOnX}
            y1={PAD_T - 4}
            y2={CHART_H - PAD_B}
            stroke="var(--hl-muted)"
            strokeOpacity="0.55"
            strokeDasharray="3 4"
            strokeWidth="1.2"
          />

          {/* Area fill & stroke */}
          <path d={areaPath} fill="url(#haldenAreaGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="url(#haldenLineGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Active drop line & point */}
          <line
            x1={activePt.x}
            x2={activePt.x}
            y1={activePt.y}
            y2={CHART_H - PAD_B}
            stroke="var(--hl-orange)"
            strokeDasharray="3 4"
            strokeWidth="1.3"
          />
          <circle
            cx={activePt.x}
            cy={activePt.y}
            r="5"
            fill="var(--hl-surface)"
            stroke="var(--hl-orange)"
            strokeWidth="2.5"
          />

          {/* Invisible interactive targets for each week */}
          {points.map((pt, idx) => (
            <circle
              key={pt.week}
              cx={pt.x}
              cy={pt.y}
              r="14"
              fill="transparent"
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
            />
          ))}
        </svg>

        {/* X-Axis Week Labels */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingRight: 36,
            marginTop: 2,
          }}
        >
          {['Wk 36', 'Wk 38', 'Wk 40', 'Wk 42', 'Wk 44', 'Wk 46'].map((label) => {
            const idx = series.findIndex((s) => s.week === label);
            const isSelected = activeIndex === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => idx >= 0 && setActiveIndex(idx)}
                style={{
                  border: 'none',
                  background: isSelected ? 'var(--hl-orange-soft)' : 'transparent',
                  color: isSelected ? 'var(--hl-orange)' : 'var(--hl-muted)',
                  fontWeight: isSelected ? 700 : 500,
                  fontSize: 11,
                  padding: isSelected ? '3px 8px' : '3px 4px',
                  borderRadius: 999,
                  cursor: 'pointer',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
