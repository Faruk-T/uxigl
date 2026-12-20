import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CLOUDSYNC_FOOTER_COLUMNS } from '../data';

export const CloudSyncFooter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="cs-footer" className="cs-footer">
      <div className="cs-container">
        <div className="cs-footer-grid">
          <div>
            <a href="#cs-hero" className="cs-brand">
              <img
                src="/demos/cloudsync/logo.jpg"
                alt="CloudSync logo"
                className="cs-brand-logo"
              />
              <span>CloudSync</span>
            </a>
            <p className="cs-footer-tagline">Secure. Simple. Together.</p>
          </div>

          {CLOUDSYNC_FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="cs-footer-col-title">{col.title}</h3>
              <ul className="cs-footer-list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="cs-footer-col-title">Subscribe to our newsletter</h3>
            <p className="cs-footer-tagline" style={{ marginTop: 0 }}>
              Get the latest updates and tips.
            </p>
            <form className="cs-newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="cs-newsletter-input"
                placeholder="Enter your email"
                aria-label="Newsletter email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
              />
              <button
                type="submit"
                className="cs-newsletter-btn"
                aria-label="Subscribe to newsletter"
              >
                {subscribed ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <ArrowRight size={15} aria-hidden="true" />
                )}
              </button>
            </form>
            {subscribed && (
              <p
                style={{
                  margin: '8px 0 0',
                  fontSize: 12.5,
                  color: 'var(--cs-primary)',
                  fontWeight: 600,
                }}
              >
                Subscribed! Check your inbox for CloudSync tips.
              </p>
            )}
          </div>
        </div>

        <div className="cs-footer-bottom">
          <span>© 2026 CloudSync. All rights reserved.</span>
          <div className="cs-footer-socials">
            <a href="#cs-footer" onClick={(e) => e.preventDefault()} aria-label="Facebook">
              f
            </a>
            <a href="#cs-footer" onClick={(e) => e.preventDefault()} aria-label="LinkedIn">
              in
            </a>
            <a href="#cs-footer" onClick={(e) => e.preventDefault()} aria-label="X">
              𝕏
            </a>
            <a href="#cs-footer" onClick={(e) => e.preventDefault()} aria-label="YouTube">
              ▶
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
