import React from 'react';
import {
  Bookmark,
  Building2,
  Car,
  CheckCircle2,
  DollarSign,
  Dumbbell,
  MapPin,
  Maximize2,
  Sparkles,
  Trees,
  Waves,
  X,
} from 'lucide-react';
import {
  NUVESTA_AMENITIES,
  NUVESTA_HISTOGRAM_HEIGHTS,
  NUVESTA_LOCATIONS,
  NUVESTA_PLACE_TYPES,
} from './nuvestaData';
import type {
  NuvestaAmenity,
  NuvestaFilterState,
  NuvestaPlaceType,
  NuvestaPricePreset,
} from './nuvestaTypes';

export interface NuvestaFilterRailProps {
  filters: NuvestaFilterState;
  matchCount: number;
  activeFilterCount: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onChange: (next: NuvestaFilterState) => void;
  onClearAll: () => void;
  onSaveSearch: () => void;
}

const PRICE_PRESETS: Array<{ id: NuvestaPricePreset; label: string; max: number }> = [
  { id: 'under-1k', label: 'Under $300', max: 300 },
  { id: '1k-15k', label: '$300 - $400', max: 400 },
  { id: 'over-15k', label: 'More Than $400', max: 600 },
  { id: 'custom', label: 'Custom', max: 600 },
];

const AMENITY_ICONS: Record<NuvestaAmenity, React.ReactNode> = {
  Garden: <Trees size={13} aria-hidden="true" />,
  Gym: <Dumbbell size={13} aria-hidden="true" />,
  Garage: <Car size={13} aria-hidden="true" />,
  Pool: <Waves size={13} aria-hidden="true" />,
};

export const NuvestaFilterRail: React.FC<NuvestaFilterRailProps> = ({
  filters,
  matchCount,
  activeFilterCount,
  isOpenMobile,
  onCloseMobile,
  onChange,
  onClearAll,
  onSaveSearch,
}) => {
  const toggleLocation = (key: string) => {
    const exists = filters.locations.includes(key);
    onChange({
      ...filters,
      locations: exists
        ? filters.locations.filter((item) => item !== key)
        : [...filters.locations, key],
    });
  };

  const togglePlaceType = (type: NuvestaPlaceType) => {
    const exists = filters.placeTypes.includes(type);
    onChange({
      ...filters,
      placeTypes: exists
        ? filters.placeTypes.filter((item) => item !== type)
        : [...filters.placeTypes, type],
    });
  };

  const toggleAmenity = (amenity: NuvestaAmenity) => {
    const exists = filters.amenities.includes(amenity);
    onChange({
      ...filters,
      amenities: exists
        ? filters.amenities.filter((item) => item !== amenity)
        : [...filters.amenities, amenity],
    });
  };

  return (
    <aside
      className={`nv-filter-rail${isOpenMobile ? ' is-open' : ''}`}
      aria-label="Property filters"
    >
      <div className="nv-filter-head">
        <div>
          <div className="nv-filter-title-row">
            <h2 className="nv-filter-title">Custom Filter</h2>
            <span className="nv-filter-count">{activeFilterCount}</span>
          </div>
          <p className="nv-filter-sub">{matchCount} homes match</p>
        </div>
        <div className="nv-filter-head-actions">
          <div style={{ display: 'flex', gap: 4 }}>
            <button type="button" className="nv-clear-btn" onClick={onClearAll}>
              Clear all
            </button>
            {isOpenMobile && (
              <button
                type="button"
                className="nv-fc-reset"
                aria-label="Close filters"
                onClick={onCloseMobile}
              >
                <X size={15} />
              </button>
            )}
          </div>
          <button type="button" className="nv-save-btn" onClick={onSaveSearch}>
            <Bookmark size={12} aria-hidden="true" />
            <span>Save search</span>
          </button>
        </div>
      </div>

      {/* Location */}
      <section className="nv-filter-card">
        <div className="nv-fc-head">
          <span className="nv-fc-title">
            <MapPin size={14} aria-hidden="true" />
            Location
          </span>
          <button
            type="button"
            className="nv-fc-reset"
            aria-label="Reset location filter"
            onClick={() => onChange({ ...filters, locations: [] })}
          >
            <X size={13} />
          </button>
        </div>
        <div className="nv-check-list">
          {NUVESTA_LOCATIONS.map((loc) => {
            const checked = filters.locations.includes(loc.key);
            return (
              <label
                key={loc.key}
                className={`nv-check-row${checked ? ' is-checked' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleLocation(loc.key)}
                />
                <span className="nv-check-label">{loc.label}</span>
                <span className="nv-check-count">{loc.count}</span>
              </label>
            );
          })}
        </div>
      </section>

      {/* Price Range */}
      <section className="nv-filter-card">
        <div className="nv-fc-head">
          <span className="nv-fc-title">
            <DollarSign size={14} aria-hidden="true" />
            Price Range
          </span>
          <button
            type="button"
            className="nv-fc-reset"
            aria-label="Reset price filter"
            onClick={() =>
              onChange({ ...filters, pricePreset: 'custom', priceMin: 200, priceMax: 600 })
            }
          >
            <X size={13} />
          </button>
        </div>
        <div className="nv-preset-list">
          {PRICE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`nv-pill-choice${filters.pricePreset === preset.id ? ' is-active' : ''}`}
              onClick={() =>
                onChange({ ...filters, pricePreset: preset.id, priceMax: preset.max })
              }
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="nv-price-box">
          <div className="nv-price-row">
            <span>
              ${filters.priceMin} — ${filters.priceMax}
            </span>
            <span className="nv-price-period">Monthly</span>
          </div>
          <div className="nv-histogram" aria-hidden="true">
            {NUVESTA_HISTOGRAM_HEIGHTS.map((height, idx) => {
              const bucketMax = 250 + idx * 50;
              const inRange = bucketMax <= filters.priceMax + 25;
              return (
                <span
                  key={idx}
                  className={`nv-hist-bar${inRange ? ' is-in-range' : ''}`}
                  style={{ height: `${height}%` }}
                />
              );
            })}
          </div>
          <input
            type="range"
            className="nv-range-slider"
            min={250}
            max={600}
            step={10}
            value={filters.priceMax}
            aria-label="Maximum monthly price"
            onChange={(e) =>
              onChange({
                ...filters,
                pricePreset: 'custom',
                priceMax: Number(e.target.value),
              })
            }
          />
        </div>
      </section>

      {/* Size & Rooms */}
      <section className="nv-filter-card">
        <div className="nv-fc-head">
          <span className="nv-fc-title">
            <Maximize2 size={14} aria-hidden="true" />
            Size & Rooms
          </span>
          <button
            type="button"
            className="nv-fc-reset"
            aria-label="Reset size filter"
            onClick={() =>
              onChange({
                ...filters,
                minBeds: null,
                minBaths: null,
                minSqft: '',
                maxSqft: '',
              })
            }
          >
            <X size={13} />
          </button>
        </div>

        <div className="nv-size-row">
          <span className="nv-size-label">Beds</span>
          <div className="nv-size-pills">
            {[null, 2, 3, 4].map((val) => (
              <button
                key={String(val)}
                type="button"
                className={`nv-size-btn${filters.minBeds === val ? ' is-active' : ''}`}
                onClick={() => onChange({ ...filters, minBeds: val })}
              >
                {val === null ? 'Any' : `${val}+`}
              </button>
            ))}
          </div>
        </div>

        <div className="nv-size-row">
          <span className="nv-size-label">Baths</span>
          <div className="nv-size-pills">
            {[null, 2, 3].map((val) => (
              <button
                key={String(val)}
                type="button"
                className={`nv-size-btn${filters.minBaths === val ? ' is-active' : ''}`}
                onClick={() => onChange({ ...filters, minBaths: val })}
              >
                {val === null ? 'Any' : `${val}+`}
              </button>
            ))}
          </div>
        </div>

        <div className="nv-sqft-grid">
          <label className="nv-sqft-field">
            <input
              type="number"
              placeholder="Min"
              value={filters.minSqft}
              aria-label="Minimum square feet"
              onChange={(e) => onChange({ ...filters, minSqft: e.target.value })}
            />
            <span>Sq ft</span>
          </label>
          <label className="nv-sqft-field">
            <input
              type="number"
              placeholder="Max"
              value={filters.maxSqft}
              aria-label="Maximum square feet"
              onChange={(e) => onChange({ ...filters, maxSqft: e.target.value })}
            />
            <span>Sq ft</span>
          </label>
        </div>
      </section>

      {/* Type Of Place */}
      <section className="nv-filter-card">
        <div className="nv-fc-head">
          <span className="nv-fc-title">
            <Building2 size={14} aria-hidden="true" />
            Type Of Place
          </span>
          <button
            type="button"
            className="nv-fc-reset"
            aria-label="Reset place type filter"
            onClick={() => onChange({ ...filters, placeTypes: [] })}
          >
            <X size={13} />
          </button>
        </div>
        <div className="nv-check-list">
          {NUVESTA_PLACE_TYPES.map((item) => {
            const checked = filters.placeTypes.includes(item.type);
            return (
              <label
                key={item.type}
                className={`nv-check-row${checked ? ' is-checked' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => togglePlaceType(item.type)}
                />
                <span className="nv-check-label">{item.type}</span>
                <span className="nv-check-count">{item.count}</span>
              </label>
            );
          })}
        </div>
      </section>

      {/* Amenities */}
      <section className="nv-filter-card">
        <div className="nv-fc-head">
          <span className="nv-fc-title">
            <Sparkles size={14} aria-hidden="true" />
            Amenities
          </span>
          <button
            type="button"
            className="nv-fc-reset"
            aria-label="Reset amenities filter"
            onClick={() => onChange({ ...filters, amenities: [], verifiedOnly: true })}
          >
            <X size={13} />
          </button>
        </div>

        <div className="nv-amenity-grid">
          {NUVESTA_AMENITIES.map((amenity) => {
            const active = filters.amenities.includes(amenity);
            return (
              <button
                key={amenity}
                type="button"
                className={`nv-amenity-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => toggleAmenity(amenity)}
              >
                {AMENITY_ICONS[amenity]}
                <span>{amenity}</span>
              </button>
            );
          })}
        </div>

        <div className="nv-verified-row">
          <span className="nv-verified-label">
            <CheckCircle2 size={14} aria-hidden="true" />
            Verified listings
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={filters.verifiedOnly}
            aria-label="Show verified listings only"
            className={`nv-switch${filters.verifiedOnly ? ' is-on' : ''}`}
            onClick={() =>
              onChange({ ...filters, verifiedOnly: !filters.verifiedOnly })
            }
          >
            <span className="nv-switch-thumb" />
          </button>
        </div>
      </section>
    </aside>
  );
};
