import React, { useEffect, useState } from 'react';
import { ArrowRight, Home, Menu, Moon, Sun, X } from 'lucide-react';
import { DWELLIO_NAV_LINKS } from '../data';
import type { DwellioThemeMode } from '../types';

interface DwellioNavbarProps {
  theme: DwellioThemeMode;
  activeNav: string;
  onSelectNav: (id: string) => void;
  onToggleTheme: () => void;
  onGetStarted: () => void;
}

export const DwellioNavbar: React.FC<DwellioNavbarProps> = ({
  theme,
  activeNav,
  onSelectNav,
  onToggleTheme,
  onGetStarted,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = (event?: Event) => {
      const target = event?.target as HTMLElement | Document | null;
      const scrollTop =
        target && 'scrollTop' in target ? target.scrollTop : window.scrollY;
      setScrolled(scrollTop > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => window.removeEventListener('scroll', onScroll, true);
  }, []);

  return (
    <header className={`dw-navbar ${scrolled ? 'dw-navbar--scrolled' : ''}`}>
      <div className="dw-container dw-navbar-inner">
        <a
          href="#dwellio-hero"
          className="dw-brand"
          onClick={() => onSelectNav('home')}
        >
          <span className="dw-brand-icon" aria-hidden="true">
            <Home size={18} strokeWidth={2.2} />
          </span>
          <span>Dwellio</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="dw-nav-links">
            {DWELLIO_NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`dw-nav-link ${activeNav === link.id ? 'dw-nav-link--active' : ''}`}
                  onClick={() => onSelectNav(link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="dw-nav-actions">
          <button
            type="button"
            className="dw-icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="dw-btn-primary dw-nav-cta-desktop"
            onClick={onGetStarted}
          >
            <span>Get Started</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="dw-icon-btn dw-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="dw-mobile-menu">
          {DWELLIO_NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => {
                onSelectNav(link.id);
                setMobileOpen(false);
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
