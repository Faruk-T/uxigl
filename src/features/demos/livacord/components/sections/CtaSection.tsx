import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Button } from '../../../../../components/primitives';
import type { UiCopy } from '../../types';
import { openExternalUrl } from '../../navigation';

interface CtaSectionProps {
  ui: UiCopy;
}

export function CtaSection({ ui }: CtaSectionProps) {
  return (
    <section className="section" style={{ paddingTop: 28 }}>
      <div className="container">
        <div className="glass-card cta-box">
          <div>
            <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', margin: '0 0 12px', lineHeight: 1.2 }}>
              {ui.ctaTitleLead} <span className="text-gradient">{ui.ctaTitleHighlight}</span>{' '}
              {ui.ctaTitleTail}
            </h2>
            <p style={{ margin: '0 0 24px', color: 'var(--lc-text-secondary)', maxWidth: 600 }}>
              {ui.ctaSubtitle}
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button
                variant="filled"
                size="lg"
                pill
                trailingIcon={<ArrowUpRight size={16} />}
                onClick={() => openExternalUrl('https://github.com/umitunc/livacord')}
              >
                {ui.ctaGithub}
              </Button>
              <Button
                variant="glass"
                size="lg"
                pill
                leadingIcon={<BookOpen size={16} />}
                onClick={() =>
                  openExternalUrl('https://github.com/umitunc/livacord/blob/main/docs/REQUIREMENTS.md')
                }
              >
                {ui.ctaPrd}
              </Button>
            </div>
          </div>

          <img
            src="/demos/livacord/logo/livacord-maskod.png"
            alt="Livacord 3D Mascot"
            className="cta-mascot"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
