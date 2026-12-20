import React from 'react';
import { Headphones, Home, MapPin, ShieldCheck } from 'lucide-react';
import { DWELLIO_FEATURES } from '../data';
import type { DwellioFeatureIcon } from '../types';

const FEATURE_ICON_MAP: Record<DwellioFeatureIcon, React.ReactNode> = {
  home: <Home size={20} strokeWidth={2.2} aria-hidden="true" />,
  shield: <ShieldCheck size={20} strokeWidth={2.2} aria-hidden="true" />,
  headphones: <Headphones size={20} strokeWidth={2.2} aria-hidden="true" />,
  pin: <MapPin size={20} strokeWidth={2.2} aria-hidden="true" />,
};

export const DwellioFeatures: React.FC = () => {
  return (
    <section id="dwellio-features" className="dw-section">
      <div className="dw-container">
        <div className="dw-section-center">
          <h2 className="dw-section-title">Our Key Features</h2>
          <p className="dw-section-subtitle">
            Everything you need for a better home buying experience.
          </p>
        </div>

        <div className="dw-features-grid">
          {DWELLIO_FEATURES.map((feature) => (
            <article key={feature.id} className="dw-feature-card">
              <div className="dw-feature-icon">{FEATURE_ICON_MAP[feature.icon]}</div>
              <h3 className="dw-feature-title">{feature.title}</h3>
              <p className="dw-feature-desc">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
