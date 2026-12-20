import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface CloudSyncCtaBannerProps {
  onStartFree: () => void;
  onLearnMore: () => void;
}

export const CloudSyncCtaBanner: React.FC<CloudSyncCtaBannerProps> = ({
  onStartFree,
  onLearnMore,
}) => {
  return (
    <section id="cs-cta" className="cs-cta-wrap">
      <div className="cs-container">
        <div className="cs-cta-banner">
          <div>
            <div className="cs-cta-kicker">Ready to Get Started?</div>
            <h2 className="cs-cta-title">Work Smarter with CloudSync</h2>
            <p className="cs-cta-desc">
              Join thousands of teams already using CloudSync to simplify their
              file management and collaboration.
            </p>
            <div className="cs-cta-actions">
              <button type="button" className="cs-btn-white" onClick={onStartFree}>
                <span>Get Started Free</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="cs-btn-ghost-light"
                onClick={onLearnMore}
              >
                <Play size={13} fill="currentColor" aria-hidden="true" />
                <span>Learn More</span>
              </button>
            </div>
          </div>

          <div className="cs-cta-media">
            <img
              src="/demos/cloudsync/cta-laptop.jpg"
              alt="CloudSync workspace displayed on a sleek laptop with cloud sync badge"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
