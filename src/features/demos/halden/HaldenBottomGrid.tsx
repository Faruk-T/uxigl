import React from 'react';
import { HALDEN_ENGINEERS } from './data';
import type { HaldenNightPage } from './types';

export interface HaldenBottomGridProps {
  pages: HaldenNightPage[];
  swapApplied: boolean;
  swapSkipped: boolean;
  onApplySwap: () => void;
  onSkipSwap: () => void;
  onResetSwap: () => void;
}

const getEngineer = (id: string) =>
  HALDEN_ENGINEERS.find((e) => e.id === id) ?? HALDEN_ENGINEERS[0];

export const HaldenBottomGrid: React.FC<HaldenBottomGridProps> = ({
  pages,
  swapApplied,
  swapSkipped,
  onApplySwap,
  onSkipSwap,
  onResetSwap,
}) => {
  const marta = getEngineer('marta');
  const lin = getEngineer('lin');

  return (
    <div className="halden-two-col">
      {/* Night pages table card */}
      <section className="halden-card" aria-label="Night pages week 46">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 14.5, fontWeight: 600, color: 'var(--hl-text)' }}>
            Night pages, week 46
          </h2>
          <span
            style={{
              padding: '3px 10px',
              borderRadius: 999,
              background: 'var(--hl-surface-soft)',
              border: '1px solid var(--hl-border)',
              color: 'var(--hl-text-secondary)',
              fontSize: 11.5,
              fontWeight: 500,
            }}
          >
            {pages.length} pages
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="halden-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Alert</th>
                <th>Service</th>
                <th>Paged</th>
                <th>Ack</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((row) => {
                const eng = getEngineer(row.engineerId);
                return (
                  <tr key={row.id}>
                    <td style={{ color: 'var(--hl-muted)', fontSize: 12.5 }}>
                      {row.when}
                    </td>
                    <td style={{ fontWeight: 600 }}>{row.alert}</td>
                    <td style={{ color: 'var(--hl-muted)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12 }}>
                      {row.service}
                    </td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                        <span
                          style={{
                            width: 21,
                            height: 21,
                            borderRadius: '50%',
                            background: eng.avatarBg,
                            color: eng.avatarText,
                            fontSize: 9.5,
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                          aria-hidden="true"
                        >
                          {eng.initials}
                        </span>
                        <span style={{ fontSize: 12.5 }}>{row.engineerName}</span>
                      </span>
                    </td>
                    <td style={{ color: 'var(--hl-text-secondary)', fontSize: 12.5 }}>
                      {row.ack}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Suggested swap card */}
      <section className="halden-swap-card" aria-label="Suggested swap">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 14.5, fontWeight: 600, color: 'var(--hl-text)' }}>
            Suggested swap
          </h2>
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
            Tonight
          </span>
        </div>

        <div
          style={{
            background: 'var(--hl-surface)',
            border: '1px solid var(--hl-border)',
            borderRadius: 16,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            flex: 1,
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <strong style={{ fontSize: 14, color: 'var(--hl-text)' }}>
                Saturday night: Marta to Lin
              </strong>
              <span style={{ fontSize: 11.5, color: 'var(--hl-muted)', whiteSpace: 'nowrap' }}>
                Sat 14, 22:00
              </span>
            </div>
            <p style={{ margin: '5px 0 0', fontSize: 12.5, color: 'var(--hl-muted)', lineHeight: 1.45 }}>
              Marta was paged Thu at 02:44. Lin has the fewest.
            </p>
          </div>

          <div
            style={{
              background: 'var(--hl-surface-soft)',
              border: '1px solid var(--hl-border)',
              borderRadius: 12,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              fontSize: 12.5,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: marta.avatarBg,
                    color: marta.avatarText,
                    fontSize: 9.5,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {marta.initials}
                </span>
                <span style={{ color: 'var(--hl-text)', fontWeight: 500 }}>Marta K.</span>
              </span>
              <span style={{ color: 'var(--hl-muted)' }}>
                10 → <strong style={{ color: 'var(--hl-text)' }}>9 nights</strong>
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: lin.avatarBg,
                    color: lin.avatarText,
                    fontSize: 9.5,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {lin.initials}
                </span>
                <span style={{ color: 'var(--hl-text)', fontWeight: 500 }}>Lin Zhou</span>
              </span>
              <span style={{ color: 'var(--hl-muted)' }}>
                8 → <strong style={{ color: 'var(--hl-text)' }}>9 nights</strong>
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              {swapApplied ? (
                <button
                  type="button"
                  onClick={onResetSwap}
                  style={{
                    border: '1px solid var(--hl-border-strong)',
                    borderRadius: 999,
                    background: 'var(--hl-surface-soft)',
                    color: 'var(--hl-text)',
                    padding: '8px 16px',
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Swap applied · Undo
                </button>
              ) : swapSkipped ? (
                <button
                  type="button"
                  onClick={onResetSwap}
                  style={{
                    border: '1px solid var(--hl-border-strong)',
                    borderRadius: 999,
                    background: 'var(--hl-surface-soft)',
                    color: 'var(--hl-text)',
                    padding: '8px 16px',
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Skipped · Restore
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onApplySwap}
                    style={{
                      border: 'none',
                      borderRadius: 999,
                      background: 'var(--hl-btn-bg)',
                      color: 'var(--hl-btn-text)',
                      padding: '8px 18px',
                      fontSize: 12.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Apply swap
                  </button>
                  <button
                    type="button"
                    onClick={onSkipSwap}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--hl-text-secondary)',
                      fontSize: 12.5,
                      fontWeight: 500,
                      cursor: 'pointer',
                      padding: '6px 8px',
                    }}
                  >
                    Skip
                  </button>
                </>
              )}
            </div>

            <span style={{ fontSize: 12, color: 'var(--hl-muted)' }}>
              Score 0.96 →{' '}
              <strong style={{ color: 'var(--hl-green)' }}>0.98</strong>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
