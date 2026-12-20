import React from 'react';
import { Star } from 'lucide-react';
import { DWELLIO_TESTIMONIALS } from '../data';

export const DwellioTestimonials: React.FC = () => {
  return (
    <section id="dwellio-testimonials" className="dw-section">
      <div className="dw-container">
        <div className="dw-section-center">
          <h2 className="dw-section-title">What Our Clients Say</h2>
          <p className="dw-section-subtitle">
            Trusted by thousands of homeowners and investors.
          </p>
        </div>

        <div className="dw-testimonials-grid">
          {DWELLIO_TESTIMONIALS.map((client) => (
            <article key={client.id} className="dw-testimonial-card">
              <img
                src={client.avatarSrc}
                alt={client.name}
                className="dw-testimonial-avatar"
                loading="lazy"
              />
              <div className="dw-testimonial-content">
                <p className="dw-testimonial-quote">&ldquo;{client.quote}&rdquo;</p>
                <div className="dw-testimonial-meta">
                  <div>
                    <div className="dw-testimonial-name">{client.name}</div>
                    <div className="dw-testimonial-role">{client.role}</div>
                  </div>
                  <div
                    className="dw-stars"
                    aria-label={`${client.rating} out of 5 stars`}
                  >
                    {Array.from({ length: client.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={14}
                        fill="currentColor"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
