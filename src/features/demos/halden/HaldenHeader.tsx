import React from 'react';
import { Download, Menu } from 'lucide-react';
import { HALDEN_ENGINEERS, HALDEN_RANGES } from './data';
import type { HaldenRangeId } from './types';

export interface HaldenHeaderProps {
  title: string;
  subtitle: string;
  range: HaldenRangeId;
  onRangeChange: (range: HaldenRangeId) => void;
  onExport: () => void;
  onOpenMobileMenu: () => void;
}

export const HaldenHeader: React.FC<HaldenHeaderProps> = ({
  title,
  subtitle,
  range,
  onRangeChange,
  onExport,
  onOpenMobileMenu,
}) => (
  <header className="halden-header">
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <button
        type="button"
        className="halden-mobile-btn"
        onClick={onOpenMobileMenu}
        aria-label="Open Halden navigation"
      >
        <Menu size={17} aria-hidden="true" />
      </button>
      <div>
        <h1
          style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '-0.025em',
            color: 'var(--hl-text)',
          }}
        >
          {title}
        </h1>
        <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--hl-muted)' }}>
          {subtitle}
        </p>
      </div>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      {/* Overlapping engineer avatar stack */}
      <div
        style={{ display: 'inline-flex', alignItems: 'center' }}
        aria-label="6 engineers on rotation"
      >
        {HALDEN_ENGINEERS.slice(0, 5).map((eng, idx) => (
          <span
            key={eng.id}
            title={eng.name}
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: eng.avatarBg,
              color: eng.avatarText,
              border: '2px solid var(--hl-shell-bg)',
              marginLeft: idx === 0 ? 0 : -8,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 10.5,
              fontWeight: 700,
            }}
          >
            {eng.initials}
          </span>
        ))}
        <span
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: 'var(--hl-surface-soft)',
            color: 'var(--hl-text-secondary)',
            border: '2px solid var(--hl-shell-bg)',
            marginLeft: -8,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 10.5,
            fontWeight: 700,
          }}
        >
          +1
        </span>
      </div>

      {/* Range segmented control */}
      <div className="halden-range-group" role="tablist" aria-label="Timeframe">
        {HALDEN_RANGES.map((r) => {
          const isActive = range === r.id;
          return (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onRangeChange(r.id)}
              className={`halden-range-btn${isActive ? ' halden-range-btn--active' : ''}`}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      <button type="button" className="halden-export-btn" onClick={onExport}>
        <Download size={14} aria-hidden="true" />
        <span>Export</span>
      </button>
    </div>
  </header>
);
