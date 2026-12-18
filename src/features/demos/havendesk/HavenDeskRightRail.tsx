import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Info,
  Lock,
  RefreshCw,
  ShieldX,
} from 'lucide-react';
import type { ActivityFeedItem, AttentionItem, AttentionTone } from './types';

export interface HavenDeskRightRailProps {
  attentionItems: AttentionItem[];
  reviewItems: AttentionItem[];
  activityItems: ActivityFeedItem[];
  onViewAllAttention: () => void;
  onViewAllActivity: () => void;
}

function renderAttentionIcon(tone: AttentionTone) {
  switch (tone) {
    case 'amber':
      return <AlertTriangle size={15} aria-hidden="true" />;
    case 'blue':
      return <Info size={15} aria-hidden="true" />;
    case 'green':
      return <CheckCircle2 size={15} aria-hidden="true" />;
    case 'red':
      return <Lock size={15} aria-hidden="true" />;
  }
}

function renderActivityIcon(icon: ActivityFeedItem['icon']) {
  switch (icon) {
    case 'check':
      return <CheckCircle2 size={15} aria-hidden="true" />;
    case 'block':
      return <ShieldX size={15} aria-hidden="true" />;
    case 'rotate':
      return <RefreshCw size={15} aria-hidden="true" />;
    case 'alert':
      return <AlertCircle size={15} aria-hidden="true" />;
  }
}

export const HavenDeskRightRail: React.FC<HavenDeskRightRailProps> = ({
  attentionItems,
  reviewItems,
  activityItems,
  onViewAllAttention,
  onViewAllActivity,
}) => (
  <aside className="hdesk-right-rail" aria-label="Operational alerts and recent activity">
    <section className="hdesk-card">
      <div className="hdesk-card-head">
        <h2>Need Attention</h2>
        <button type="button" className="hdesk-link-btn" onClick={onViewAllAttention}>
          <span>View all</span>
          <ArrowRight size={13} aria-hidden="true" />
        </button>
      </div>

      <div className="hdesk-attn-list">
        {attentionItems.map((item) => (
          <div key={item.id} className="hdesk-attn-item">
            <span className={`hdesk-tone-circle hdesk-tone--${item.tone}`}>
              {renderAttentionIcon(item.tone)}
            </span>
            <div className="hdesk-attn-text">
              <strong>{item.title}</strong>
              {item.subtitle && <span>{item.subtitle}</span>}
              <span>{item.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="hdesk-subhead">
        <span>Review Request</span>
        <span className="hdesk-count-pill">2</span>
      </div>

      <div className="hdesk-attn-list">
        {reviewItems.map((item) => (
          <div key={item.id} className="hdesk-attn-item">
            <span className={`hdesk-tone-circle hdesk-tone--${item.tone}`}>
              {renderAttentionIcon(item.tone)}
            </span>
            <div className="hdesk-attn-text">
              <strong>{item.title}</strong>
              <span>{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="hdesk-card">
      <div className="hdesk-card-head">
        <h2>Recent Activity</h2>
        <button type="button" className="hdesk-link-btn" onClick={onViewAllActivity}>
          <span>View all</span>
          <ArrowRight size={13} aria-hidden="true" />
        </button>
      </div>

      <div className="hdesk-activity-list">
        {activityItems.map((item) => (
          <div key={item.id} className="hdesk-activity-item">
            <span className={`hdesk-tone-circle hdesk-tone--${item.tone}`}>
              {renderActivityIcon(item.icon)}
            </span>
            <div className="hdesk-attn-text">
              <strong>{item.title}</strong>
              <span>{item.subtitle}</span>
              <span>{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  </aside>
);
