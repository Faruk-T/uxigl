import React from 'react';
import { Home } from 'lucide-react';
import { DWELLIO_NAV_LINKS } from '../data';

const SOCIAL_ITEMS = [
  { id: 'x', label: 'X', glyph: '𝕏' },
  { id: 'facebook', label: 'Facebook', glyph: 'f' },
  { id: 'instagram', label: 'Instagram', glyph: '◎' },
  { id: 'linkedin', label: 'LinkedIn', glyph: 'in' },
];

export const DwellioFooter: React.FC = () => {
  return (
    <footer id="dwellio-footer" className="dw-footer-outer">
      <div className="dw-footer">
        <div className="dw-footer-top">
          <div className="dw-footer-brand">
            <a href="#dwellio-hero" className="dw-brand">
              <span className="dw-brand-icon" aria-hidden="true">
                <Home size={18} strokeWidth={2.2} />
              </span>
              <span>Dwellio</span>
            </a>
            <p className="dw-footer-tagline">Building better living together.</p>
          </div>

          <nav className="dw-footer-links" aria-label="Footer navigation">
            {DWELLIO_NAV_LINKS.map((link) => (
              <a key={link.id} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="dw-footer-socials">
            {SOCIAL_ITEMS.map((item) => (
              <a
                key={item.id}
                href="#dwellio-footer"
                className="dw-social-btn"
                aria-label={item.label}
                onClick={(e) => e.preventDefault()}
              >
                <span aria-hidden="true">{item.glyph}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="dw-footer-bottom">
          <span>© 2026 Dwellio. All rights reserved.</span>
          <div className="dw-footer-legal">
            <a href="#dwellio-footer" onClick={(e) => e.preventDefault()}>
              Privacy Policy
            </a>
            <a href="#dwellio-footer" onClick={(e) => e.preventDefault()}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
