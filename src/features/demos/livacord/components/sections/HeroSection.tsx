import { ArrowRight, PlayCircle } from 'lucide-react';
import { Button } from '../../../../../components/primitives';
import type { MetricBadge, ThemeMode, UiCopy } from '../../types';
import { resolveThemedMockup } from '../../resolveThemedMockup';
import { HeroBackdrop } from '../../components/sections/HeroBackdrop';
import { scrollToSection } from '../../navigation';

interface HeroSectionProps {
  ui: UiCopy;
  theme: ThemeMode;
  metrics: readonly MetricBadge[];
}

export function HeroSection({ ui, theme, metrics }: HeroSectionProps) {
  const heroMockupSrc = resolveThemedMockup('/demos/livacord/mockup/02-workspace-screenshare-stage.jpg', theme);

  return (
    <section id="top" className="hero">
      <HeroBackdrop />
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title" style={{ marginTop: 0 }}>
            {ui.heroTitleLead} <span className="text-gradient">{ui.heroTitleHighlight}</span>
          </h1>

          <p className="hero-subtitle">{ui.heroSubtitle}</p>

          <div className="hero-cta-row">
            <Button
              variant="filled"
              size="lg"
              pill
              trailingIcon={<ArrowRight size={16} />}
              onClick={() => scrollToSection('modes')}
            >
              {ui.heroPrimaryCta}
            </Button>

            <Button
              variant="glass"
              size="lg"
              pill
              leadingIcon={<PlayCircle size={16} />}
              onClick={() => scrollToSection('mockups')}
            >
              {ui.heroSecondaryCta}
            </Button>
          </div>

          <div className="hero-metrics">
            {metrics.map((metric) => (
              <div key={metric.label} className="metric-box">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-brand-logo">
            <img
              src="/demos/livacord/logo/livacord-colored.png"
              alt="Livacord"
              width={230}
              height={46}
              decoding="async"
            />
          </div>
          <div className="hero-mockup-frame">
            <img
              src={heroMockupSrc}
              alt="Livacord ScreenShare Workspace"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero-mascot-wrap">
            <img
              src="/demos/livacord/logo/livacord-maskod.png"
              alt="Livacord 3D Mascot"
              className="hero-mascot-float"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
