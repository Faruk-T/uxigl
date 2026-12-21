import React from 'react';
import type { SkilloraNotification } from './skilloraTypes';

export interface SkilloraNotificationsProps {
  items: SkilloraNotification[];
  onClearAll: () => void;
}

export const SkilloraNotifications: React.FC<SkilloraNotificationsProps> = ({
  items,
  onClearAll,
}) => (
  <section className="skillora-card skillora-pad" aria-label="Notifications">
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Notifications</h2>
        {items.length > 0 && (
          <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--sk-accent)' }}>
            {items.length} new
          </span>
        )}
      </div>
      {items.length > 0 && (
        <button
          type="button"
          className="skillora-btn skillora-btn--sm"
          style={{ border: 'none', background: 'transparent', color: 'var(--sk-text-muted)', padding: '0 4px' }}
          onClick={onClearAll}
        >
          Clear
        </button>
      )}
    </div>

    {items.length === 0 ? (
      <div style={{ fontSize: 12.5, color: 'var(--sk-text-soft)', padding: '8px 0' }}>
        You are all caught up.
      </div>
    ) : (
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {items.map((n, idx) => (
          <div
            key={n.id}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 8,
              padding: '10px 0',
              borderTop: idx > 0 ? '1px solid var(--sk-border)' : 'none',
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>
                {n.isUnread && (
                  <span style={{ color: 'var(--sk-accent)', marginRight: 5 }} aria-hidden="true">
                    ●
                  </span>
                )}
                {n.title}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--sk-text-muted)', marginTop: 2 }}>
                {n.subtitle}
              </div>
            </div>
            <span
              style={{
                fontSize: 11.5,
                color: idx === 0 ? 'var(--sk-accent)' : 'var(--sk-text-soft)',
                whiteSpace: 'nowrap',
                fontWeight: 600,
              }}
            >
              {n.timeLabel}
            </span>
          </div>
        ))}
      </div>
    )}
  </section>
);
