import React from 'react';
import type { HaldenEngineer } from './types';

export interface HaldenNightsCardProps {
  engineers: HaldenEngineer[];
  swapApplied: boolean;
}

const MAX_BAR_NIGHTS = 11;
const EVEN_PCT = (9.3 / MAX_BAR_NIGHTS) * 100;

export const HaldenNightsCard: React.FC<HaldenNightsCardProps> = ({
  engineers,
  swapApplied,
}) => {
  const totalNights = engineers.reduce((sum, e) => sum + e.nights, 0);

  return (
    <section
      className="halden-card"
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
      aria-label="Nights on call"
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 14.5, fontWeight: 600, color: 'var(--hl-text)' }}>
            Nights on call
          </h2>
          <span style={{ fontSize: 12, color: 'var(--hl-muted)' }}>Weeks 39 to 46</span>
        </div>

        {/* Column header row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '112px minmax(0, 1fr) 54px',
            alignItems: 'center',
            gap: 10,
            fontSize: 11.5,
            color: 'var(--hl-muted)',
            marginBottom: 8,
          }}
        >
          <span>Engineer</span>
          <div style={{ position: 'relative', height: 16 }}>
            <span
              style={{
                position: 'absolute',
                left: `${EVEN_PCT}%`,
                transform: 'translateX(-50%)',
                whiteSpace: 'nowrap',
              }}
            >
              Even 9.3
            </span>
          </div>
          <span style={{ textAlign: 'right' }}>Nights</span>
        </div>

        {/* Engineer rows with shared vertical Even 9.3 reference line */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 11 }}>
          {engineers.map((eng) => {
            const currentNights =
              swapApplied && eng.afterSwapNights !== undefined
                ? eng.afterSwapNights
                : eng.nights;
            const barWidthPct = (currentNights / MAX_BAR_NIGHTS) * 100;
            const showTargetDot = !swapApplied && eng.afterSwapNights !== undefined;
            const targetPct = showTargetDot
              ? (eng.afterSwapNights! / MAX_BAR_NIGHTS) * 100
              : 0;

            return (
              <div
                key={eng.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '112px minmax(0, 1fr) 54px',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: eng.avatarBg,
                      color: eng.avatarText,
                      fontSize: 10,
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    {eng.initials}
                  </span>
                  <span
                    style={{
                      fontSize: 12.5,
                      fontWeight: 500,
                      color: 'var(--hl-text)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {eng.name}
                  </span>
                </div>

                {/* Bar track */}
                <div style={{ position: 'relative', height: 18, display: 'flex', alignItems: 'center' }}>
                  {/* Dashed Even 9.3 guideline */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: `${EVEN_PCT}%`,
                      top: -6,
                      bottom: -6,
                      borderLeft: '1.5px dashed var(--hl-border-strong)',
                    }}
                  />
                  {/* Nights bar */}
                  <div
                    style={{
                      width: `${barWidthPct}%`,
                      height: 11,
                      borderRadius: 99,
                      background: 'var(--hl-lavender-bar)',
                      transition: 'width 240ms ease',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  />
                  {/* After tonight's swap marker */}
                  {showTargetDot && (
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: `${targetPct}%`,
                        transform: 'translateX(-50%)',
                        width: 9,
                        height: 9,
                        borderRadius: '50%',
                        background: 'var(--hl-surface)',
                        border: '2px solid var(--hl-orange)',
                        zIndex: 2,
                      }}
                    />
                  )}
                </div>

                {/* Right count + swap delta */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: 5,
                    fontSize: 12.5,
                  }}
                >
                  {!swapApplied && eng.deltaLabel && (
                    <span style={{ color: 'var(--hl-orange)', fontWeight: 600, fontSize: 11.5 }}>
                      {eng.deltaLabel}
                    </span>
                  )}
                  <strong style={{ color: 'var(--hl-text)' }}>{currentNights}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer legend */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          marginTop: 14,
          paddingTop: 10,
          borderTop: '1px solid var(--hl-border)',
          fontSize: 11.5,
          color: 'var(--hl-muted)',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span
              style={{
                width: 9,
                height: 6,
                borderRadius: 99,
                background: 'var(--hl-lavender-bar)',
              }}
            />
            Nights
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                border: '1.8px solid var(--hl-orange)',
              }}
            />
            After tonight&apos;s swap
          </span>
        </div>
        <span>{totalNights} nights</span>
      </div>
    </section>
  );
};
