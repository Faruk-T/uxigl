import React from 'react';
import { useOptionalTheme } from '../../providers/ThemeProvider';

export interface DemoSuspenseFallbackProps {
  label?: string;
}

/**
 * Lightweight, theme-aware (Light & Dark) suspense fallback shown briefly
 * while a lazy demo or showcase route chunk is downloaded on demand.
 */
export const DemoSuspenseFallback: React.FC<DemoSuspenseFallbackProps> = ({
  label = 'Yükleniyor…',
}) => {
  const theme = useOptionalTheme();
  const isDark = theme ? theme.resolvedMode === 'dark' : false;

  const fallbackBg = isDark ? '#0b0f17' : '#f8fafc';
  const fallbackText = isDark ? '#94a3b8' : '#475569';
  const fallbackBorder = isDark
    ? 'rgba(148, 163, 184, 0.25)'
    : 'rgba(15, 23, 42, 0.14)';
  const fallbackPrimary = isDark ? '#38bdf8' : '#2563eb';

  return (
    <div
      role="status"
      aria-live="polite"
      data-theme-mode={isDark ? 'dark' : 'light'}
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        backgroundColor: `var(--uxu-bg-canvas, ${fallbackBg})`,
        color: `var(--uxu-text-secondary, ${fallbackText})`,
        fontFamily: 'var(--uxu-font-sans, system-ui, sans-serif)',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          width: 34,
          height: 34,
          borderRadius: '50%',
          border: `3px solid var(--uxu-border-subtle, ${fallbackBorder})`,
          borderTopColor: `var(--uxu-primary, ${fallbackPrimary})`,
          animation: 'uxu-spin 0.75s linear infinite',
        }}
      />
      <span style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.01em' }}>
        {label}
      </span>
      <style>{`@keyframes uxu-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};
