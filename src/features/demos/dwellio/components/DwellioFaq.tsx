import React, { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { DWELLIO_FAQS } from '../data';

export const DwellioFaq: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const visibleFaqs = showAllFaqs
    ? DWELLIO_FAQS
    : DWELLIO_FAQS.filter((item) => item.isPrimary);

  return (
    <section id="dwellio-faq" className="dw-section">
      <div className="dw-container dw-faq-grid">
        <div className="dw-faq-media">
          <img
            src="/demos/dwellio/faq-interior.jpg"
            alt="Sunlit minimalist living room with cream sofa and indoor plants"
            loading="lazy"
          />
        </div>

        <div>
          <div className="dw-section-header-row" style={{ marginBottom: 20 }}>
            <div>
              <h2 className="dw-section-title">Frequently Asked Questions</h2>
              <p className="dw-section-subtitle">
                Find quick answers to common questions.
              </p>
            </div>
            <button
              type="button"
              className="dw-btn-outline"
              onClick={() => setShowAllFaqs((prev) => !prev)}
            >
              <span>{showAllFaqs ? 'Show Fewer' : 'View More FAQs'}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="dw-faq-list">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="dw-faq-item">
                  <button
                    type="button"
                    className="dw-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                  >
                    <span className="dw-faq-trigger-left">
                      <ArrowRight size={15} aria-hidden="true" />
                      <span>{faq.question}</span>
                    </span>
                    {isOpen ? (
                      <Minus size={16} aria-hidden="true" />
                    ) : (
                      <Plus size={16} aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && <p className="dw-faq-answer">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
