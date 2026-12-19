import { useState } from 'react';
import { Check, CheckCircle2, Copy } from 'lucide-react';
import { Button } from '../../../../../components/primitives';
import type { DeploymentModeSpec, ThemeMode, UiCopy } from '../../types';
import { resolveThemedMockup } from '../../resolveThemedMockup';
import { Badge } from '../../components/common/Badge';
import { SectionHeader } from '../../components/common/SectionHeader';
import { highlightCode } from '../../highlightCode';

interface DualModeSectionProps {
  ui: UiCopy;
  theme: ThemeMode;
  modes: readonly DeploymentModeSpec[];
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}

export function DualModeSection({ ui, theme, modes, copiedKey, onCopy }: DualModeSectionProps) {
  const [activeId, setActiveId] = useState<DeploymentModeSpec['id']>(modes[0]?.id ?? 'embedded');
  const activeMode = modes.find((mode) => mode.id === activeId) ?? modes[0];

  if (!activeMode) return null;

  const isCopied = copiedKey === activeMode.id;

  return (
    <section id="modes" className="section">
      <div className="container">
        <SectionHeader
          badge={ui.modesHeading.badge}
          tone="purple"
          title={ui.modesHeading.title}
          highlight={ui.modesHeading.highlight}
          subtitle={ui.modesHeading.subtitle}
        />

        <div className="mode-tabs" role="tablist" aria-label={ui.modesHeading.title}>
          {modes.map((mode) => (
            <Button
              key={mode.id}
              role="tab"
              aria-selected={mode.id === activeMode.id}
              variant={mode.id === activeMode.id ? 'filled' : 'glass'}
              size="md"
              pill
              onClick={() => setActiveId(mode.id)}
            >
              {mode.tabLabel}
            </Button>
          ))}
        </div>

        <div className="glass-card mode-panel">
          <div>
            <Badge tone={activeMode.id === 'embedded' ? 'cyan' : 'magenta'}>
              {activeMode.badge}
            </Badge>
            <h3 style={{ fontSize: 24, margin: '14px 0 10px', lineHeight: 1.25 }}>
              {activeMode.title}
            </h3>
            <p style={{ margin: 0, color: 'var(--lc-text-secondary)', fontSize: 14.5 }}>
              {activeMode.subtitle}
            </p>

            <ul className="mode-highlights">
              {activeMode.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} color="var(--lc-cyan)" style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="code-box">
              <div className="code-box-header">
                <span>{activeMode.codeTitle}</span>
                <Button
                  variant="glass"
                  size="xs"
                  pill
                  leadingIcon={isCopied ? <Check size={13} /> : <Copy size={13} />}
                  onClick={() => onCopy(activeMode.id, activeMode.codeSnippet)}
                >
                  {isCopied ? ui.copiedLabel : ui.copyLabel}
                </Button>
              </div>
              <pre>
                <code>{highlightCode(activeMode.codeSnippet)}</code>
              </pre>
            </div>
          </div>

          <div className="hero-mockup-frame">
            <img
              src={resolveThemedMockup(activeMode.imageSrc, theme)}
              alt={activeMode.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
