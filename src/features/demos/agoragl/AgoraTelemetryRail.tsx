import React from 'react';
import { BarChart3, Cpu, MemoryStick, TerminalSquare } from 'lucide-react';
import type { AgoraTelemetry } from './agoraTypes';

interface DonutRingProps {
  percent: number;
  size: number;
  stroke: number;
  color: string;
  showLabel?: boolean;
}

const DonutRing: React.FC<DonutRingProps> = ({
  percent,
  size,
  stroke,
  color,
  showLabel = true,
}) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--ag-ring-track)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      {showLabel && (
        <span
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            fontWeight: 700,
            color: 'var(--ag-violet-text)',
          }}
        >
          {percent}%
        </span>
      )}
    </div>
  );
};

interface CostSparklineProps {
  values: readonly number[];
}

const CostSparkline: React.FC<CostSparklineProps> = ({ values }) => {
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = Math.max(max - min, 1);
  const points = values.map((v, i) => {
    const x = (i / Math.max(values.length - 1, 1)) * 116;
    const y = 34 - ((v - min) / span) * 26;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const areaPoints = `0,38 ${points.join(' ')} 116,38`;

  return (
    <svg width="116" height="38" viewBox="0 0 116 38" aria-hidden="true">
      <polygon points={areaPoints} fill="rgba(139, 92, 246, 0.2)" />
      <polyline
        points={points.join(' ')}
        fill="none"
        stroke="var(--ag-violet)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export interface AgoraTelemetryRailProps {
  telemetry: AgoraTelemetry;
  onOpenTerminal: () => void;
}

export const AgoraTelemetryRail: React.FC<AgoraTelemetryRailProps> = ({
  telemetry,
  onOpenTerminal,
}) => {
  return (
    <aside className="ag-telemetry" aria-label="Telemetry and metrics">
      <div className="ag-telemetry-title">
        <BarChart3 size={16} color="var(--ag-violet-text)" aria-hidden="true" />
        <span>Telemetry &amp; Metrics</span>
      </div>

      <div className="ag-ring-grid">
        <div className="ag-metric-card ag-ring-card">
          <span className="ag-metric-label">Context</span>
          <DonutRing
            percent={telemetry.contextPercent}
            size={68}
            stroke={6}
            color="var(--ag-violet)"
          />
          <span className="ag-metric-sub">{telemetry.contextDetail}</span>
        </div>

        <div className="ag-metric-card ag-ring-card">
          <span className="ag-metric-label">Auto-Compact</span>
          <DonutRing
            percent={telemetry.autoCompactPercent}
            size={68}
            stroke={6}
            color="rgba(139, 92, 246, 0.72)"
          />
          <span className="ag-metric-sub">{telemetry.autoCompactDetail}</span>
        </div>
      </div>

      <div className="ag-metric-card">
        <span className="ag-metric-label">Cost &amp; Spend</span>
        <div className="ag-row-between" style={{ alignItems: 'flex-end' }}>
          <div>
            <div className="ag-metric-value">{telemetry.costTotal}</div>
            <div className="ag-metric-sub">{telemetry.costRate}</div>
          </div>
          <CostSparkline values={telemetry.costSparkline} />
        </div>
      </div>

      <div className="ag-metric-card">
        <span className="ag-metric-label">Token Usage</span>
        <div className="ag-row-between">
          <strong style={{ fontSize: 16 }}>{telemetry.tokensLabel}</strong>
          <span className="ag-metric-sub">{telemetry.tokensRate}</span>
        </div>
        <div className="ag-progress-track">
          <div
            className="ag-progress-fill"
            style={{ width: `${telemetry.tokensPercent}%` }}
          />
        </div>
      </div>

      <div className="ag-metric-card">
        <span className="ag-metric-label">Resources</span>
        <div className="ag-row-between">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Cpu size={14} color="var(--ag-text-muted)" aria-hidden="true" />
            <span>CPU</span>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <strong>{telemetry.cpuPercent}%</strong>
            <DonutRing
              percent={telemetry.cpuPercent}
              size={22}
              stroke={3}
              color="var(--ag-violet)"
              showLabel={false}
            />
          </span>
        </div>

        <div className="ag-row-between">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <MemoryStick size={14} color="var(--ag-text-muted)" aria-hidden="true" />
            <span>RAM</span>
          </span>
          <strong>{telemetry.ramUsed}</strong>
        </div>

        <div className="ag-progress-track">
          <div
            className="ag-progress-fill"
            style={{ width: `${telemetry.ramPercent}%` }}
          />
        </div>

        <button type="button" className="ag-shell-link" onClick={onOpenTerminal}>
          <TerminalSquare size={13} aria-hidden="true" />
          <span>
            {telemetry.runningShells} running shell
            {telemetry.runningShells === 1 ? '' : 's'}
          </span>
        </button>
      </div>

      <div className="ag-metric-card">
        <span className="ag-metric-label">Session</span>
        <div className="ag-metric-value" style={{ fontSize: 18 }}>
          {telemetry.uptime}
        </div>
        <div className="ag-metric-sub">{telemetry.resetLabel}</div>
        <div
          style={{
            borderTop: '1px solid var(--ag-border)',
            marginTop: 4,
            paddingTop: 8,
            fontSize: 12.5,
            color: 'var(--ag-text-secondary)',
          }}
        >
          {telemetry.totalCalls}
        </div>
      </div>
    </aside>
  );
};
