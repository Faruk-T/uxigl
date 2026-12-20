import React from 'react';
import { ArrowRight, Building2, DollarSign, Home, Search } from 'lucide-react';
import type { DwellioSearchFilter, PriceRangeFilter, PropertyTypeFilter } from '../types';

interface DwellioHeroProps {
  filter: DwellioSearchFilter;
  onChangeFilter: (next: DwellioSearchFilter) => void;
  onSearchSubmit: () => void;
  onExploreClick: () => void;
}

export const DwellioHero: React.FC<DwellioHeroProps> = ({
  filter,
  onChangeFilter,
  onSearchSubmit,
  onExploreClick,
}) => {
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="dwellio-hero" className="dw-hero-wrap">
      <div className="dw-hero-backdrop">
        <div className="dw-container dw-hero-grid">
          <div className="dw-hero-copy">
            <div className="dw-hero-pill">
              <Home size={14} aria-hidden="true" />
              <span>Find Your Perfect Home</span>
            </div>
            <h1 className="dw-hero-title">
              Find Your
              <br />
              Dream Home
            </h1>
            <p className="dw-hero-subtitle">
              Discover modern and affordable properties in the best locations.
            </p>
            <button
              type="button"
              className="dw-btn-primary"
              onClick={onExploreClick}
            >
              <span>Explore Properties</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="dw-hero-visual">
            <div className="dw-hero-image-frame">
              <img
                src="/demos/dwellio/hero-villa.jpg"
                alt="Modern two-story luxury villa with warm wood accents and glass facade"
                className="dw-hero-image"
                decoding="sync"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="dw-container dw-search-bar-wrap">
        <form
          className="dw-search-bar"
          onSubmit={handleFormSubmit}
          aria-label="Property search"
        >
          <label className="dw-search-field">
            <Search size={17} aria-hidden="true" />
            <input
              type="text"
              className="dw-search-input"
              placeholder="Search location..."
              aria-label="Search location"
              value={filter.query}
              onChange={(e) =>
                onChangeFilter({ ...filter, query: e.target.value })
              }
            />
          </label>

          <label className="dw-search-field">
            <Building2 size={17} aria-hidden="true" />
            <select
              className="dw-search-select"
              aria-label="Property type"
              value={filter.propertyType}
              onChange={(e) =>
                onChangeFilter({
                  ...filter,
                  propertyType: e.target.value as PropertyTypeFilter,
                })
              }
            >
              <option value="all">Property type</option>
              <option value="villa">Luxury Villa</option>
              <option value="family">Family Home</option>
              <option value="apartment">Smart Apartments</option>
            </select>
          </label>

          <label className="dw-search-field">
            <DollarSign size={17} aria-hidden="true" />
            <select
              className="dw-search-select"
              aria-label="Price range"
              value={filter.priceRange}
              onChange={(e) =>
                onChangeFilter({
                  ...filter,
                  priceRange: e.target.value as PriceRangeFilter,
                })
              }
            >
              <option value="all">Price range</option>
              <option value="under-500k">Under $500,000</option>
              <option value="500k-750k">$500,000 – $750,000</option>
              <option value="over-750k">$750,000+</option>
            </select>
          </label>

          <button type="submit" className="dw-btn-primary dw-search-submit">
            <Search size={15} aria-hidden="true" />
            <span>Search</span>
          </button>
        </form>
      </div>
    </section>
  );
};
