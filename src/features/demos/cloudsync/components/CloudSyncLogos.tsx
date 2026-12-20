import React from 'react';
import { CLOUDSYNC_PARTNERS } from '../data';

export const CloudSyncLogos: React.FC = () => {
  return (
    <section className="cs-logos-strip" aria-label="Trusted companies">
      <div className="cs-container cs-logos-row">
        {CLOUDSYNC_PARTNERS.map((partner) => (
          <span key={partner.id} className="cs-partner-item">
            {partner.name}
          </span>
        ))}
      </div>
    </section>
  );
};
