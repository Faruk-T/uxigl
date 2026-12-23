import React from 'react';

export interface DemoSuspenseFallbackProps {
  label?: string;
}

/**
 * Lightweight, theme-aware suspense fallback shown briefly while a lazy
 * demo or showcase route chunk is downloaded on demand.
 */
export const DemoSuspenseFallback: React.FC<DemoSuspenseFallbackProps> = ({
  label = 'Yükleniyor…',
}) => (
  <div
    role="status"
    aria-live="polite"
    style={{
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      backgroundColor: 'var(--uxu-surface-base, #0b0f17)',
      color: 'var(--uxu-text-secondary, #94a3b8)',
      fontFamily: 'var(--uxu-font-sans, system-ui, sans-serif)',
    }}
  >
    <div
      aria-hidden="true"
      style={{
        width: 34,
        height: 34,
        borderRadius: '50%',
        border: '3px solid var(--uxu-border-subtle, rgba(148, 163, 184, 0.25))',
        borderTopColor: 'var(--uxu-primary, #38bdf8)',
        animation: 'uxu-spin 0.75s linear infinite',
      }}
    />
    <span style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.01em' }}>
      {label}
    </span>
    <style>{`@keyframes uxu-spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);
