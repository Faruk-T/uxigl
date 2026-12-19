import type { UiCopy } from '../../types';

interface FooterProps {
  ui: UiCopy;
}

export function Footer({ ui }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img
            src="/demos/livacord/logo/livacord-colored.png"
            alt="Livacord"
            width={118}
            height={24}
            loading="lazy"
            decoding="async"
            style={{ height: 24, width: 'auto' }}
          />
          <span>{ui.footerTagline}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <a href="/llms.txt" target="_blank" rel="noreferrer">
            llms.txt
          </a>
          <a href="https://www.truncgil.com" target="_blank" rel="noreferrer">
            {ui.footerPortal}
          </a>
          <a href="https://uxigl.truncgil.com" target="_blank" rel="noreferrer">
            truncgil-uxigl
          </a>
          <a href="https://github.com/umitunc/livacord" target="_blank" rel="noreferrer">
            {ui.footerRepo}
          </a>
        </div>
      </div>
    </footer>
  );
}
