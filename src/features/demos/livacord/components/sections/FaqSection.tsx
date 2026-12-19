import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem, SectionHeading } from '../../types';
import { SectionHeader } from '../../components/common/SectionHeader';

interface FaqSectionProps {
  heading: SectionHeading;
  items: readonly FaqItem[];
}

export function FaqSection({ heading, items }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section id="faq" className="section">
      <div className="container">
        <SectionHeader
          badge={heading.badge}
          tone="emerald"
          title={heading.title}
          highlight={heading.highlight}
          subtitle={heading.subtitle}
        />

        <div className="faq-list">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article key={item.id} className="glass-card faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={`faq-chevron ${isOpen ? 'faq-chevron--open' : ''}`}
                  />
                </button>
                {isOpen && <p className="faq-answer">{item.answer}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
