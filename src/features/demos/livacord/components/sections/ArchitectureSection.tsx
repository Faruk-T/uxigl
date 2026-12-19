import {
  Atom,
  Check,
  Container,
  Copy,
  Database,
  FileCode2,
  Radio,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { Button } from '../../../../../components/primitives';
import type { ArchitectureLayer, TechBadge, UiCopy } from '../../types';
import { Badge } from '../../components/common/Badge';
import { SectionHeader } from '../../components/common/SectionHeader';

const TECH_ICON_MAP: Record<string, typeof Radio> = {
  'LiveKit SFU': Radio,
  'React 19': Atom,
  TypeScript: FileCode2,
  '../../../../../components/primitives': Sparkles,
  'Node.js / Go': Server,
  PostgreSQL: Database,
  Redis: Zap,
  'Docker Compose': Container,
};

interface ArchitectureSectionProps {
  ui: UiCopy;
  layers: readonly ArchitectureLayer[];
  techStack: readonly TechBadge[];
  quickStartCommand: string;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}

export function ArchitectureSection({
  ui,
  layers,
  techStack,
  quickStartCommand,
  copiedKey,
  onCopy,
}: ArchitectureSectionProps) {
  const isCopied = copiedKey === 'quickstart';

  return (
    <section id="architecture" className="section">
      <div className="container">
        <SectionHeader
          badge={ui.archHeading.badge}
          tone="blue"
          title={ui.archHeading.title}
          highlight={ui.archHeading.highlight}
          subtitle={ui.archHeading.subtitle}
        />

        <div className="arch-grid">
          {layers.map((layer) => (
            <article key={layer.id} className="glass-card arch-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <strong style={{ fontSize: 17 }}>{layer.name}</strong>
                <Badge tone={layer.tone}>{layer.id}</Badge>
              </div>
              <span style={{ fontSize: 11.5, color: 'var(--lc-sky)', fontWeight: 600 }}>
                {layer.direction}
              </span>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--lc-text-secondary)' }}>
                {layer.summary}
              </p>
              <div className="arch-modules">
                {layer.modules.map((mod) => (
                  <span key={mod} className="arch-chip">
                    {mod}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="stack-marquee" aria-label="Tech Stack">
          <div className="stack-track">
            {[...techStack, ...techStack].map((tech, idx) => {
              const Icon = TECH_ICON_MAP[tech.name] ?? Radio;
              return (
                <Badge key={`${tech.name}-${idx}`} tone="cyan">
                  <Icon size={14} />
                  {tech.name}
                  <span style={{ opacity: 0.65, fontWeight: 500 }}>· {tech.category}</span>
                </Badge>
              );
            })}
          </div>
        </div>

        <div className="quickstart-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Terminal size={17} color="var(--lc-sky)" style={{ flexShrink: 0 }} />
            <code>{quickStartCommand}</code>
          </div>
          <Button
            variant="glass"
            size="sm"
            pill
            leadingIcon={isCopied ? <Check size={14} /> : <Copy size={14} />}
            onClick={() => onCopy('quickstart', quickStartCommand)}
          >
            {isCopied ? ui.copiedLabel : ui.copyCommandLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
