import React, { useEffect, useState } from 'react';
import { CalendarCheck, MapPin, X } from 'lucide-react';
import type { DwellioResidenceItem } from '../types';

interface DwellioPropertyModalProps {
  residence: DwellioResidenceItem | null;
  onClose: () => void;
}

export const DwellioPropertyModal: React.FC<DwellioPropertyModalProps> = ({
  residence,
  onClose,
}) => {
  const [tourBooked, setTourBooked] = useState(false);

  useEffect(() => {
    setTourBooked(false);
  }, [residence?.id]);

  useEffect(() => {
    if (!residence) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [residence, onClose]);

  if (!residence) return null;

  return (
    <div
      className="dw-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dw-modal-title"
      onClick={onClose}
    >
      <div className="dw-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="dw-modal-media">
          <img src={residence.imageSrc} alt={residence.imageAlt} />
          <button
            type="button"
            className="dw-modal-close"
            onClick={onClose}
            aria-label="Close property details"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="dw-modal-body">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: 12,
            }}
          >
            <h3 id="dw-modal-title" className="dw-property-title" style={{ fontSize: 22 }}>
              {residence.title}
            </h3>
            <span className="dw-property-price" style={{ fontSize: 22 }}>
              {residence.priceFormatted}
            </span>
          </div>

          <div className="dw-property-location" style={{ marginTop: 6 }}>
            <MapPin size={14} aria-hidden="true" />
            <span>{residence.location}</span>
          </div>

          <div className="dw-modal-specs">
            <span className="dw-spec-chip">{residence.beds} Bedrooms</span>
            <span className="dw-spec-chip">{residence.baths} Bathrooms</span>
            <span className="dw-spec-chip">{residence.areaSqft}</span>
          </div>

          <p className="dw-section-subtitle" style={{ marginBottom: 20 }}>
            {residence.summary}
          </p>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button type="button" className="dw-btn-outline" onClick={onClose}>
              Close
            </button>
            <button
              type="button"
              className="dw-btn-primary"
              onClick={() => setTourBooked(true)}
            >
              <CalendarCheck size={15} aria-hidden="true" />
              <span>{tourBooked ? 'Tour Request Sent' : 'Schedule Private Tour'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
