import React from 'react';
import {
  ArrowRight,
  CloudCog,
  History,
  RefreshCw,
  Share2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { CLOUDSYNC_FEATURES } from '../data';
import type { CloudSyncFeatureIcon, CloudSyncFeatureItem } from '../types';

const FEATURE_ICON_MAP: Record<CloudSyncFeatureIcon, React.ReactNode> = {
  sync: <RefreshCw size={19} strokeWidth={2.1} aria-hidden="true" />,
  collab: <Users size={19} strokeWidth={2.1} aria-hidden="true" />,
  security: <ShieldCheck size={19} strokeWidth={2.1} aria-hidden="true" />,
  history: <History size={19} strokeWidth={2.1} aria-hidden="true" />,
  share: <Share2 size={19} strokeWidth={2.1} aria-hidden="true" />,
  storage: <CloudCog size={19} strokeWidth={2.1} aria-hidden="true" />,
};

interface CloudSyncFeaturesProps {
  onSelectFeature: (feature: CloudSyncFeatureItem) => void;
}

export const CloudSyncFeatures: React.FC<CloudSyncFeaturesProps> = ({
  onSelectFeature,
}) => {
  return (
    <section id="cs-features" className="cs-section">
      <div className="cs-container">
        <div className="cs-section-center">
          <h2 className="cs-section-title">Powerful Features for Modern Workflows</h2>
          <p className="cs-section-subtitle">
            Everything you need to keep your files organized, your team aligned,
            and your business moving forward.
          </p>
        </div>

        <div className="cs-features-grid">
          {CLOUDSYNC_FEATURES.map((feature) => (
            <article key={feature.id} className="cs-feature-card">
              <div className="cs-feature-head">
                <div className="cs-feature-icon">{FEATURE_ICON_MAP[feature.icon]}</div>
                <div>
                  <h3 className="cs-feature-title">{feature.title}</h3>
                  <p className="cs-feature-desc">{feature.description}</p>
                  <button
                    type="button"
                    className="cs-learn-link"
                    onClick={() => onSelectFeature(feature)}
                  >
                    <span>Learn more</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {feature.illustrationSrc && (
                <div className="cs-feature-art">
                  <img
                    src={feature.illustrationSrc}
                    alt={feature.illustrationAlt ?? feature.title}
                    loading="lazy"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
