import React from 'react';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { CLOUDSYNC_TRUST_AVATARS } from '../data';

interface CloudSyncHeroProps {
  onStartFree: () => void;
  onWatchVideo: () => void;
}

export const CloudSyncHero: React.FC<CloudSyncHeroProps> = ({
  onStartFree,
  onWatchVideo,
}) => {
  return (
    <section id="cs-hero" className="cs-hero">
      <div className="cs-container cs-hero-grid">
        <div>
          <span className="cs-pill">Your Data, Always in Sync</span>
          <h1 className="cs-hero-title">
            Smarter Cloud
            <br />
            Storage for Modern
            <br />
            Teams
          </h1>
          <p className="cs-hero-subtitle">
            Secure, flexible, and built for collaboration. CloudSync helps your
            team store, share, and manage files — anywhere, anytime.
          </p>

          <div className="cs-hero-actions">
            <button type="button" className="cs-btn-primary" onClick={onStartFree}>
              <span>Get Started Free</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button type="button" className="cs-btn-secondary" onClick={onWatchVideo}>
              <Play size={14} fill="currentColor" aria-hidden="true" />
              <span>Watch Video</span>
            </button>
          </div>

          <div className="cs-trust-row">
            <div className="cs-avatar-stack">
              {CLOUDSYNC_TRUST_AVATARS.map((avatar) => (
                <img key={avatar.alt} src={avatar.src} alt={avatar.alt} />
              ))}
            </div>
            <span className="cs-trust-label">
              Trusted by <strong>50,000+</strong> teams worldwide
            </span>
          </div>
        </div>

        <div className="cs-hero-visual">
          <div className="cs-hero-card-frame">
            <img
              src="/demos/cloudsync/hero-workspace.jpg"
              alt="CloudSync modern cloud storage workspace mockup"
              className="cs-hero-image"
              decoding="sync"
            />
          </div>

          <div className="cs-floating-chip cs-floating-chip--top">
            <CheckCircle2 size={16} color="#1a73e8" aria-hidden="true" />
            <span>File synced — All up to date</span>
          </div>

          <div className="cs-floating-storage" aria-label="Storage usage summary">
            <div style={{ fontSize: 11.5, color: 'var(--cs-ink-muted)', fontWeight: 600 }}>
              Storage Used
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--cs-ink)' }}>
              68%
            </div>
            <div className="cs-storage-bar">
              <div className="cs-storage-fill" />
            </div>
            <div style={{ fontSize: 11, color: 'var(--cs-ink-muted)' }}>
              34 GB / 50 GB
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
