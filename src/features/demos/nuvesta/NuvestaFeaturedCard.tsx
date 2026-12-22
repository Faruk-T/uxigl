import React from 'react';
import { Bookmark, CheckCircle2, MapPin, Star } from 'lucide-react';
import type { NuvestaProperty } from './nuvestaTypes';

export interface NuvestaFeaturedCardProps {
  property: NuvestaProperty;
  isSelected: boolean;
  isSaved: boolean;
  onSelect: (property: NuvestaProperty) => void;
  onToggleSave: (id: string) => void;
}

export const NuvestaFeaturedCard: React.FC<NuvestaFeaturedCardProps> = ({
  property,
  isSelected,
  isSaved,
  onSelect,
  onToggleSave,
}) => {
  return (
    <article
      className="nv-featured-card"
      data-selected={isSelected ? 'true' : 'false'}
      onClick={() => onSelect(property)}
    >
      <div className="nv-featured-media">
        <img src={property.image} alt={property.title} />
        <div className="nv-media-badges">
          <span className="nv-pill-selected">
            • Selected · {property.typeBadge}
          </span>
          {property.verified && (
            <span className="nv-pill-verified">
              <CheckCircle2 size={12} aria-hidden="true" />
              Verified
            </span>
          )}
        </div>
        <span className="nv-media-photos-pill">
          {property.photoCount} Photos
          {property.has3DTour ? ' · 3D Tour' : ''}
        </span>
      </div>

      <div className="nv-featured-body">
        <div className="nv-featured-top">
          <div>
            <h3 className="nv-featured-title">{property.title}</h3>
            <span className="nv-loc-line">
              <MapPin size={12} aria-hidden="true" />
              {property.location}
            </span>
          </div>
          <button
            type="button"
            className={`nv-bookmark-btn${isSaved ? ' is-saved' : ''}`}
            aria-label={isSaved ? `Remove ${property.title} from favorites` : `Save ${property.title}`}
            aria-pressed={isSaved}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(property.id);
            }}
          >
            <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <p className="nv-featured-desc">{property.summary}</p>

        <div className="nv-spec-chips">
          <span className="nv-spec-chip">{property.beds} Beds</span>
          <span className="nv-spec-chip">{property.baths} Baths</span>
          <span className="nv-spec-chip">{property.sqft.toLocaleString()} sqft</span>
        </div>

        <div className="nv-featured-foot">
          <div>
            <span className="nv-price-main">{property.priceLabel}</span>{' '}
            <span className="nv-price-unit">{property.priceUnit}</span>
          </div>
          <div className="nv-featured-meta">
            <span className="nv-rating-inline">
              <Star size={13} aria-hidden="true" />
              {property.rating.toFixed(1)}
            </span>
            {property.statusTag && (
              <span className="nv-status-pill">{property.statusTag}</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
