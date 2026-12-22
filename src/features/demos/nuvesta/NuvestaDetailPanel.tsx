import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Car,
  CheckCircle2,
  MapPin,
  Maximize2,
  MessageSquare,
  Share2,
  Star,
} from 'lucide-react';
import { NuvestaMapCard } from './NuvestaMapCard';
import type { NuvestaDetailTab, NuvestaProperty } from './nuvestaTypes';

export interface NuvestaDetailPanelProps {
  property: NuvestaProperty;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onAction: (title: string, description: string) => void;
}

export const NuvestaDetailPanel: React.FC<NuvestaDetailPanelProps> = ({
  property,
  isSaved,
  onToggleSave,
  onAction,
}) => {
  const [activeTab, setActiveTab] = useState<NuvestaDetailTab>('overview');
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);

  useEffect(() => {
    setActiveImgIdx(0);
    setActiveTab('overview');
  }, [property.id]);

  const currentHero = property.gallery[activeImgIdx] ?? property.image;

  return (
    <aside className="nv-detail" aria-label="Selected property details">
      {/* Hero Image Gallery */}
      <div className="nv-detail-hero">
        <img src={currentHero} alt={property.title} />
        <div className="nv-media-badges">
          {property.verified && (
            <span className="nv-pill-verified">
              <CheckCircle2 size={12} aria-hidden="true" />
              {property.typeBadge} · Verified
            </span>
          )}
        </div>
        <div className="nv-detail-hero-actions">
          <span className="nv-hero-pill">
            {activeImgIdx + 1}/{property.photoCount}
          </span>
          <button
            type="button"
            className="nv-hero-icon"
            aria-label={`Share ${property.title}`}
            onClick={() => onAction('Link Copied', `${property.title} link ready to share.`)}
          >
            <Share2 size={13} />
          </button>
          <button
            type="button"
            className={`nv-hero-icon${isSaved ? ' is-saved' : ''}`}
            aria-label={isSaved ? 'Remove from favorites' : 'Save to favorites'}
            onClick={() => onToggleSave(property.id)}
          >
            <Bookmark size={13} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="nv-detail-hero-overlay">
          <div style={{ minWidth: 0 }}>
            <span className="nv-detail-hero-loc">
              <MapPin size={11} aria-hidden="true" />
              {property.district}
            </span>
            <h2 className="nv-detail-hero-title">{property.title}</h2>
          </div>
          <div className="nv-thumb-strip">
            {property.gallery.slice(0, 3).map((src, idx) => (
              <button
                key={src}
                type="button"
                className={`nv-thumb-btn${idx === activeImgIdx ? ' is-active' : ''}`}
                aria-label={`Preview photo ${idx + 1}`}
                onClick={() => setActiveImgIdx(idx)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Price Summary */}
      <div className="nv-detail-price-box">
        <div>
          <div>
            <span className="nv-price-main" style={{ fontSize: 17 }}>
              {property.priceLabel}
            </span>{' '}
            <span className="nv-price-unit">{property.priceUnit}</span>
          </div>
          <div className="nv-detail-price-sub">Utilities & concierge included</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className="nv-avail-pill">
            <span className="nv-avail-dot" aria-hidden="true" />
            {property.availableNow ? 'Available Now' : 'Waitlist'}
          </span>
          <div
            className="nv-rating-inline"
            style={{ justifyContent: 'flex-end', marginTop: 4, fontSize: 11 }}
          >
            <Star size={11} aria-hidden="true" />
            <span>
              {property.rating.toFixed(1)}{' '}
              <span style={{ color: 'var(--nv-muted)', fontWeight: 500 }}>
                ({property.reviewCount} reviews)
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="nv-detail-tabs" role="tablist" aria-label="Property detail tabs">
        {(['overview', 'reviews', 'about'] as NuvestaDetailTab[]).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={`nv-tab-btn${activeTab === tab ? ' is-active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="nv-metrics-grid">
            <div className="nv-metric-card">
              <div className="nv-metric-label">
                <span>Area</span>
                <Maximize2 size={11} aria-hidden="true" />
              </div>
              <div className="nv-metric-value">{property.sqft.toLocaleString()} sqft</div>
            </div>
            <div className="nv-metric-card">
              <div className="nv-metric-label">
                <span>Layout</span>
              </div>
              <div className="nv-metric-value">
                {property.beds} Bd · {property.baths} Ba
              </div>
            </div>
            <div className="nv-metric-card">
              <div className="nv-metric-label">
                <span>Capacity</span>
                <Car size={11} aria-hidden="true" />
              </div>
              <div className="nv-metric-value">
                {property.rooms} Rm · {property.parking} Car
              </div>
            </div>
          </div>

          <div>
            <div className="nv-brief-head">
              <h3 className="nv-brief-title">Architectural Brief</h3>
              <span className="nv-brief-link">{property.specHighlights}</span>
            </div>
            <p className="nv-brief-text">{property.architecturalBrief}</p>
            <div className="nv-tag-row">
              {property.highlightTags.map((tag) => (
                <span key={tag} className="nv-tag-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'reviews' && (
        <div className="nv-review-list">
          {property.reviews.map((review) => (
            <div key={review.id} className="nv-review-item">
              <div className="nv-review-head">
                <span>{review.author}</span>
                <span className="nv-rating-inline" style={{ fontSize: 11 }}>
                  <Star size={11} aria-hidden="true" />
                  {review.rating.toFixed(1)}
                </span>
              </div>
              <p className="nv-review-body">{review.comment}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'about' && (
        <div className="nv-review-item">
          <div className="nv-review-head">
            <span>Neighborhood & Sustainability</span>
            <span className="nv-brief-link">{property.energyRating}</span>
          </div>
          <p className="nv-review-body">
            Located in {property.district} with a Walk Score of {property.walkScore} and Transit
            Score of {property.transitScore}. Nearest station: {property.nearestTransit} (
            {property.walkMinutes} min walk).
          </p>
        </div>
      )}

      {/* Advisor */}
      <div className="nv-advisor-card">
        <img
          src={property.advisorAvatar}
          alt={property.advisorName}
          className="nv-advisor-avatar"
        />
        <div className="nv-advisor-meta">
          <div className="nv-advisor-name">{property.advisorName}</div>
          <div className="nv-advisor-role">{property.advisorRole}</div>
        </div>
        <button
          type="button"
          className="nv-icon-btn"
          aria-label={`Message ${property.advisorName}`}
          onClick={() =>
            onAction(`Message ${property.advisorName}`, `Chat started for ${property.title}.`)
          }
        >
          <MessageSquare size={16} />
        </button>
      </div>

      {/* Primary Actions */}
      <div className="nv-cta-row">
        <button
          type="button"
          className="nv-btn-outline"
          onClick={() =>
            onAction('Tour Scheduled', `Private viewing request sent for ${property.title}.`)
          }
        >
          <Calendar size={14} aria-hidden="true" />
          <span>Schedule Tour</span>
        </button>
        <button
          type="button"
          className="nv-btn-primary"
          onClick={() =>
            onAction('Reservation Started', `Order summary opened for ${property.title}.`)
          }
        >
          <span>Order Now</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>

      {/* Map Preview */}
      <NuvestaMapCard property={property} />

      {/* Lease & Cost Snapshot */}
      <div className="nv-lease-card">
        <div className="nv-lease-head">
          <span>Lease & Cost Snapshot</span>
          <span className="nv-avail-pill">No broker fee</span>
        </div>
        <div className="nv-lease-grid">
          <div className="nv-lease-item">
            <div className="nv-lease-label">Deposit</div>
            <div className="nv-lease-val">{property.deposit}</div>
          </div>
          <div className="nv-lease-item">
            <div className="nv-lease-label">Move-in</div>
            <div className="nv-lease-val">{property.moveIn}</div>
          </div>
          <div className="nv-lease-item">
            <div className="nv-lease-label">Energy</div>
            <div className="nv-lease-val">{property.energyRating}</div>
          </div>
        </div>
      </div>
    </aside>
  );
};
