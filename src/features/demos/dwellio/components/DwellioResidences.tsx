import React from 'react';
import { ArrowRight, Heart, MapPin } from 'lucide-react';
import type { DwellioResidenceItem } from '../types';

interface DwellioResidencesProps {
  residences: DwellioResidenceItem[];
  showAll: boolean;
  favorites: Set<string>;
  onToggleShowAll: () => void;
  onToggleFavorite: (id: string) => void;
  onSelectResidence: (residence: DwellioResidenceItem) => void;
  onResetFilters: () => void;
}

export const DwellioResidences: React.FC<DwellioResidencesProps> = ({
  residences,
  showAll,
  favorites,
  onToggleShowAll,
  onToggleFavorite,
  onSelectResidence,
  onResetFilters,
}) => {
  return (
    <section id="dwellio-residences" className="dw-section">
      <div className="dw-container">
        <div className="dw-section-header-row">
          <div>
            <h2 className="dw-section-title">Our Popular Residences</h2>
            <p className="dw-section-subtitle">
              Explore some of our most sought-after properties.
            </p>
          </div>
          <button
            type="button"
            className="dw-btn-outline"
            onClick={onToggleShowAll}
          >
            <span>{showAll ? 'Show Featured Only' : 'View All Properties'}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        {residences.length === 0 ? (
          <div className="dw-empty-state">
            <p className="dw-section-subtitle" style={{ marginBottom: 16 }}>
              No residences match your current filter criteria.
            </p>
            <button type="button" className="dw-btn-primary" onClick={onResetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="dw-residences-grid">
            {residences.map((item) => {
              const isFav = favorites.has(item.id);
              return (
                <article key={item.id} className="dw-property-card">
                  <div className="dw-property-media">
                    <img src={item.imageSrc} alt={item.imageAlt} loading="lazy" />
                    <button
                      type="button"
                      className={`dw-fav-btn ${isFav ? 'dw-fav-btn--active' : ''}`}
                      onClick={() => onToggleFavorite(item.id)}
                      aria-label={
                        isFav
                          ? `Remove ${item.title} from favorites`
                          : `Save ${item.title} to favorites`
                      }
                      aria-pressed={isFav}
                    >
                      <Heart
                        size={16}
                        fill={isFav ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="dw-property-body">
                    <h3 className="dw-property-title">{item.title}</h3>
                    <div className="dw-property-location">
                      <MapPin size={14} aria-hidden="true" />
                      <span>{item.location}</span>
                    </div>

                    <div className="dw-property-footer">
                      <span className="dw-property-price">{item.priceFormatted}</span>
                      <button
                        type="button"
                        className="dw-btn-primary dw-property-cta"
                        onClick={() => onSelectResidence(item)}
                      >
                        <span>View Details</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
