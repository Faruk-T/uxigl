import React, { useState } from 'react';
import {
  Calendar,
  CalendarCheck,
  CarFront,
  Clock,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { AI_QUICK_ACTIONS } from './data';
import type { AiQuickActionId } from './types';

const ACTION_ICONS: Record<AiQuickActionId, React.ReactNode> = {
  bookings: <Calendar size={16} color="currentColor" aria-hidden="true" />,
  revenue: <Clock size={16} color="currentColor" aria-hidden="true" />,
  fleet: <CarFront size={16} color="currentColor" aria-hidden="true" />,
  maintenance: <CalendarCheck size={16} color="currentColor" aria-hidden="true" />,
};

export const DriveProAiCard: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [reply, setReply] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = prompt.trim();
    if (!cleaned) return;
    setReply(
      `DrivePro AI: Analyzed "${cleaned}". Fleet utilization is at 79.8% with 86 available cars and $48,720 in monthly revenue.`
    );
    setPrompt('');
  };

  return (
    <section
      className="drivepro-card"
      style={{
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 12,
      }}
      aria-label="AI Assistant"
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} color="#6366f1" aria-hidden="true" />
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--dp-text)' }}>
              AI Assistant
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setReply(null)}
            aria-label="Clear assistant response"
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--dp-muted)',
              cursor: 'pointer',
              padding: 4,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--dp-muted)' }}>
          Get quick insights and manage your fleet.
        </p>

        <div className="drivepro-ai-grid">
          {AI_QUICK_ACTIONS.map((action) => (
            <button
              key={action.id}
              type="button"
              className="drivepro-ai-tile"
              onClick={() => setReply(action.response)}
            >
              <span style={{ flexShrink: 0, display: 'inline-flex' }}>
                {ACTION_ICONS[action.id]}
              </span>
              <span style={{ lineHeight: 1.3 }}>{action.label}</span>
            </button>
          ))}
        </div>

        {reply && (
          <div
            role="status"
            style={{
              marginTop: 12,
              padding: '10px 12px',
              borderRadius: 12,
              background: 'var(--dp-ai-reply-bg)',
              border: '1px solid var(--dp-ai-reply-border)',
              fontSize: 12.5,
              color: 'var(--dp-text)',
              lineHeight: 1.45,
            }}
          >
            {reply}
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          border: '1px solid var(--dp-border-strong)',
          background: 'var(--dp-surface-soft)',
          borderRadius: 999,
          padding: '5px 5px 5px 14px',
        }}
      >
        <Sparkles size={15} color="#6366f1" aria-hidden="true" />
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask anything..."
          aria-label="Ask DrivePro AI Assistant"
          style={{
            border: 'none',
            outline: 'none',
            background: 'transparent',
            flex: 1,
            minWidth: 0,
            fontSize: 13,
            color: 'var(--dp-text)',
          }}
        />
        <button
          type="submit"
          aria-label="Send message to AI Assistant"
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: 'none',
            background: 'var(--dp-accent-bg)',
            color: 'var(--dp-accent-text)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <Send size={14} aria-hidden="true" />
        </button>
      </form>
    </section>
  );
};
