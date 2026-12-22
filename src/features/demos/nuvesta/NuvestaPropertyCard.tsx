import React from 'react';
import { ArrowRight, Bookmark, MapPin, Star } from 'lucide-react';
import type { NuvestaProperty } from './nuvestaTypes';

export interface NuvestaPropertyCardProps {
  property: NuvestaProperty;
  isSelected: boolean;
  isSaved: boolean;
  onSelect: (property: NuvestaProperty) => void;
  onToggleSave: (id: string) => void;
}

export const NuvestaPropertyCard: React.FC<NuvestaPropertyCardProps> = ({
  property,
  isSelected,
  isSaved,
  onSelect,
  onToggleSave,
}) => {
  return (
    <article
      className={`nv-card${isSelected ? ' is-selected' : ''}`}
      onClick={() => onSelect(property)}
    >
      <div className="nv-card-media">
        <img src={property.image} alt={property.title} />
        <span className="nv-type-badge">{property.typeBadge}</span>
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
        <span className="nv-rating-pill">
          <Star size={11} aria-hidden="true" />
          {property.rating.toFixed(1)}
        </span>
      </div>

      <div className="nv-card-body">
        <h3 className="nv-card-title">{property.title}</h3>
        <span className="nv-loc-line">
          <MapPin size={11} aria-hidden="true" />
          {property.location}
        </span>
        <div className="nv-card-specs">
          {property.beds} Beds · {property.baths} Baths · {property.sqft.toLocaleString()} sqft
        </div>
        <div className="nv-card-foot">
          <div>
            <span className="nv-price-main" style={{ fontSize: 14.5 }}>
              {property.priceLabel}
            </span>{' '}
            <span className="nv-price-unit">{property.priceUnit}</span>
          </div>
          <button
            type="button"
            className="nv-details-link"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(property);
            }}
          >
            <span>Details</span>
            <ArrowRight size={12} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
