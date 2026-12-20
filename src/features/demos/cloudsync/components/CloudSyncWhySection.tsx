import React from 'react';
import { Layers, MonitorSmartphone, ShieldCheck, Users } from 'lucide-react';
import { CLOUDSYNC_WHY_ITEMS } from '../data';
import type { CloudSyncWhyIcon } from '../types';

const WHY_ICON_MAP: Record<CloudSyncWhyIcon, React.ReactNode> = {
  shield: <ShieldCheck size={19} strokeWidth={2.1} aria-hidden="true" />,
  users: <Users size={19} strokeWidth={2.1} aria-hidden="true" />,
  devices: <MonitorSmartphone size={19} strokeWidth={2.1} aria-hidden="true" />,
  scale: <Layers size={19} strokeWidth={2.1} aria-hidden="true" />,
};

export const CloudSyncWhySection: React.FC = () => {
  return (
    <section id="cs-why" className="cs-section">
      <div className="cs-container cs-why-grid">
        <div className="cs-why-photo">
          <img
            src="/demos/cloudsync/team-collab.jpg"
            alt="Modern team smiling and collaborating around a laptop in a bright office"
            loading="lazy"
          />
        </div>

        <div>
          <span className="cs-pill">Why CloudSync</span>
          <h2 className="cs-section-title">
            Built for Teams,
            <br />
            Designed for You
          </h2>
          <p className="cs-section-subtitle">
            From small businesses to large enterprises, CloudSync gives you the
            tools to work smarter, move faster, and stay connected.
          </p>

          <div className="cs-why-benefits">
            {CLOUDSYNC_WHY_ITEMS.map((item) => (
              <div key={item.id} className="cs-why-card">
                <div className={`cs-why-icon cs-why-icon--${item.tone}`}>
                  {WHY_ICON_MAP[item.icon]}
                </div>
                <div>
                  <h3 className="cs-why-card-title">{item.title}</h3>
                  <p className="cs-why-card-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
