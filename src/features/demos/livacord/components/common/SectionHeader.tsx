import type { AccentTone } from '../../types';

interface SectionHeaderProps {
  badge?: string;
  tone?: AccentTone;
  title: string;
  highlight?: string;
  subtitle: string;
}

export function SectionHeader({ title, highlight, subtitle }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <h2 style={{ marginTop: 0 }}>
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      <p>{subtitle}</p>
    </div>
  );
}
