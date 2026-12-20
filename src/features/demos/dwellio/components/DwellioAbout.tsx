import React from 'react';
import { DWELLIO_STATS } from '../data';

export const DwellioAbout: React.FC = () => {
  return (
    <section id="dwellio-about" className="dw-section">
      <div className="dw-container dw-about-grid">
        <div className="dw-about-media">
          <img
            src="/demos/dwellio/about-pool-villa.jpg"
            alt="Luxury modern residence overlooking a twilight swimming pool"
            loading="lazy"
          />
        </div>

        <div>
          <span className="dw-badge-soft">Why Choose Dwellio?</span>
          <h2 className="dw-section-title">
            We Help You Find
            <br />
            Your Dream Home
          </h2>
          <p className="dw-section-subtitle">
            With years of experience in real estate, we make home buying simple,
            secure and stress-free.
          </p>

          <div className="dw-about-stats">
            {DWELLIO_STATS.map((stat) => (
              <div key={stat.label} className="dw-stat-item">
                <div className="dw-stat-value">{stat.value}</div>
                <div className="dw-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
