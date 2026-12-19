import { Layers, Monitor, PhoneCall, Radio, ShieldCheck, Users } from 'lucide-react';
import type { FeatureIconKey, FeatureItem, SectionHeading } from '../../types';
import { SectionHeader } from '../../components/common/SectionHeader';

interface FeaturesSectionProps {
  heading: SectionHeading;
  features: readonly FeatureItem[];
}

const ICON_MAP: Record<FeatureIconKey, typeof Radio> = {
  radio: Radio,
  shield: ShieldCheck,
  layers: Layers,
  users: Users,
  monitor: Monitor,
  phoneCall: PhoneCall,
};

export function FeaturesSection({ heading, features }: FeaturesSectionProps) {
  return (
    <section id="features" className="section">
      <div className="container">
        <SectionHeader
          badge={heading.badge}
          tone="cyan"
          title={heading.title}
          highlight={heading.highlight}
          subtitle={heading.subtitle}
        />

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <article key={feature.id} className="glass-card feature-card">
                <div className="feature-icon-row">
                  <div className="feature-icon-box">
                    <Icon size={21} />
                  </div>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
