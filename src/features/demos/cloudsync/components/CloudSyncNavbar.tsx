import React, { useState } from 'react';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { CLOUDSYNC_NAV_ITEMS } from '../data';
import type { CloudSyncThemeMode } from '../types';

interface CloudSyncNavbarProps {
  theme: CloudSyncThemeMode;
  onToggleTheme: () => void;
  onOpenTrial: () => void;
}

export const CloudSyncNavbar: React.FC<CloudSyncNavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenTrial,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="cs-navbar">
      <div className="cs-container cs-navbar-inner">
        <a href="#cs-hero" className="cs-brand">
          <img
            src="/demos/cloudsync/logo.jpg"
            alt="CloudSync logo"
            className="cs-brand-logo"
          />
          <span>CloudSync</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="cs-nav-links">
            {CLOUDSYNC_NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={item.href} className="cs-nav-link">
                  <span>{item.label}</span>
                  {item.hasChevron && <ChevronDown size={14} aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="cs-nav-actions">
          <button
            type="button"
            className="cs-icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
          </button>

          <div className="cs-nav-actions cs-nav-desktop-actions">
            <button type="button" className="cs-text-btn" onClick={onOpenTrial}>
              Login
            </button>
            <button type="button" className="cs-btn-primary" onClick={onOpenTrial}>
              Get Started
            </button>
          </div>

          <button
            type="button"
            className="cs-icon-btn cs-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="cs-mobile-menu">
          {CLOUDSYNC_NAV_ITEMS.map((item) => (
            <a key={item.id} href={item.href} onClick={() => setMobileOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
