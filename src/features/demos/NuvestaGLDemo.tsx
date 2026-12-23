import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, List } from 'lucide-react';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './nuvesta/nuvesta.theme.css';
import './nuvesta/nuvesta.layout.css';
import './nuvesta/nuvesta.filters.css';
import './nuvesta/nuvesta.cards.css';
import './nuvesta/nuvesta.detail.css';
import {
  NUVESTA_INITIAL_FILTERS,
  NUVESTA_PROPERTIES,
} from './nuvesta/nuvestaData';
import { NuvestaTopbar } from './nuvesta/NuvestaTopbar';
import { NuvestaFilterRail } from './nuvesta/NuvestaFilterRail';
import { NuvestaFeaturedCard } from './nuvesta/NuvestaFeaturedCard';
import { NuvestaPropertyCard } from './nuvesta/NuvestaPropertyCard';
import { NuvestaDetailPanel } from './nuvesta/NuvestaDetailPanel';
import type {
  NuvestaFilterState,
  NuvestaNavMode,
  NuvestaProperty,
  NuvestaSortKey,
  NuvestaViewMode,
} from './nuvesta/nuvestaTypes';

export interface NuvestaGLDemoProps {
  /** Optional navigation callback when integrating into a host shell */
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  /** Optional custom property listings (defaults to built-in showcase data) */
  properties?: NuvestaProperty[];
  /** Optional initial filter state override */
  initialFilters?: NuvestaFilterState;
}

export const NuvestaGLDemo: React.FC<NuvestaGLDemoProps> = ({
  properties = NUVESTA_PROPERTIES,
  initialFilters = NUVESTA_INITIAL_FILTERS,
}) => {
  const { resolvedMode, setMode } = useTheme();
  const { notify } = useToast();

  const forcedTheme =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('theme')
      : null;
  const isDark =
    forcedTheme === 'dark'
      ? true
      : forcedTheme === 'light'
      ? false
      : resolvedMode === 'dark';

  const [activeMode, setActiveMode] = useState<NuvestaNavMode>('buy');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<NuvestaFilterState>(initialFilters);
  const [sortBy, setSortBy] = useState<NuvestaSortKey>('recommended');
  const [viewMode, setViewMode] = useState<NuvestaViewMode>('grid');
  const [savedIds, setSavedIds] = useState<string[]>([
    'midnight-ridge-villa',
    'dream-house-realty',
  ]);
  const [selectedId, setSelectedId] = useState<string>('midnight-ridge-villa');
  const [activePage, setActivePage] = useState<number>(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeFilterCount = useMemo(() => {
    let count = filters.locations.length + filters.placeTypes.length + filters.amenities.length;
    if (filters.minBeds !== null) count += 1;
    if (filters.minBaths !== null) count += 1;
    if (filters.minSqft || filters.maxSqft) count += 1;
    if (filters.priceMax < 600) count += 1;
    if (filters.verifiedOnly) count += 1;
    return count;
  }, [filters]);

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const minSqft = filters.minSqft ? Number(filters.minSqft) : null;
    const maxSqft = filters.maxSqft ? Number(filters.maxSqft) : null;

    const list = properties.filter((item) => {
      if (activeMode === 'favorites' && !savedIds.includes(item.id)) return false;
      if (activeMode === 'buy' && item.mode === 'rent') return false;
      if (activeMode === 'rent' && item.mode === 'buy') return false;
      if (filters.verifiedOnly && !item.verified) return false;
      if (filters.locations.length > 0 && !filters.locations.includes(item.cityKey)) return false;
      if (filters.placeTypes.length > 0 && !filters.placeTypes.includes(item.placeType)) {
        return false;
      }
      if (filters.amenities.length > 0) {
        const hasAll = filters.amenities.every((a) => item.amenities.includes(a));
        if (!hasAll) return false;
      }
      if (item.priceMonthly > filters.priceMax) return false;
      if (filters.minBeds !== null && item.beds < filters.minBeds) return false;
      if (filters.minBaths !== null && item.baths < filters.minBaths) return false;
      if (minSqft !== null && !Number.isNaN(minSqft) && item.sqft < minSqft) return false;
      if (maxSqft !== null && !Number.isNaN(maxSqft) && item.sqft > maxSqft) return false;
      if (q) {
        const hay = `${item.title} ${item.location} ${item.district} ${item.typeBadge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceMonthly - b.priceMonthly);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceMonthly - a.priceMonthly);
    if (sortBy === 'rating-desc') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeMode, filters, properties, savedIds, searchQuery, sortBy]);

  const showAllFallback =
    activeMode === 'buy' &&
    searchQuery.trim() === '' &&
    filters.locations.length === 0 &&
    filters.placeTypes.length === 0 &&
    filters.amenities.length === 0 &&
    filters.minBeds === null &&
    filters.minBaths === null &&
    filters.priceMax >= 600 &&
    !filters.minSqft &&
    !filters.maxSqft;

  const displayProperties = showAllFallback ? properties : filteredProperties;

  const featuredProperty =
    displayProperties.find((p) => p.featured) ?? displayProperties[0] ?? null;
  const gridProperties = featuredProperty
    ? displayProperties.filter((p) => p.id !== featuredProperty.id)
    : [];

  const selectedProperty: NuvestaProperty =
    displayProperties.find((p) => p.id === selectedId) ??
    featuredProperty ??
    NUVESTA_PROPERTIES[0];

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      const prop = NUVESTA_PROPERTIES.find((p) => p.id === id);
      notify({
        title: exists ? 'Removed from favorites' : 'Saved to favorites',
        description: prop?.title ?? 'Residence updated.',
        tone: exists ? 'neutral' : 'primary',
        durationMs: 2200,
      });
      return next;
    });
  };

  const handleAction = (title: string, description: string) => {
    notify({ title, description, tone: 'primary', durationMs: 2600 });
  };

  const handleClearFilters = () => {
    setFilters(NUVESTA_INITIAL_FILTERS);
    setSearchQuery('');
    setActiveMode('buy');
    notify({ title: 'Filters reset', description: 'Showing curated verified homes.', tone: 'neutral' });
  };

  return (
    <div className={`nv-shell${isDark ? ' is-dark' : ''}`} data-testid="nuvesta-demo-root">
      <NuvestaTopbar
        activeMode={activeMode}
        onModeChange={setActiveMode}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        favoriteCount={savedIds.length}
        isDark={isDark}
        onToggleTheme={() => setMode(isDark ? 'light' : 'dark')}
        onOpenFilters={() => setMobileFiltersOpen(true)}
        onAction={handleAction}
      />

      <main className="nv-workspace">
        <NuvestaFilterRail
          filters={filters}
          matchCount={displayProperties.length}
          activeFilterCount={activeFilterCount}
          isOpenMobile={mobileFiltersOpen}
          onCloseMobile={() => setMobileFiltersOpen(false)}
          onChange={setFilters}
          onClearAll={handleClearFilters}
          onSaveSearch={() =>
            handleAction('Search Saved', 'You will receive alerts for new matching listings.')
          }
        />

        <section className="nv-center-col" aria-label="Curated residences">
          <div className="nv-feed-header">
            <div className="nv-feed-title-wrap">
              <h1 className="nv-feed-title">Curated Residences</h1>
              <span className="nv-feed-subtitle">
                Showing {displayProperties.length} of {NUVESTA_PROPERTIES.length} verified homes
              </span>
            </div>

            <div className="nv-feed-controls">
              <select
                className="nv-sort-select"
                aria-label="Sort residences"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as NuvestaSortKey)}
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Rating: Highest</option>
              </select>

              <div className="nv-view-toggle" role="group" aria-label="View layout">
                <button
                  type="button"
                  className={`nv-view-btn${viewMode === 'grid' ? ' is-active' : ''}`}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                >
                  <LayoutGrid size={14} />
                </button>
                <button
                  type="button"
                  className={`nv-view-btn${viewMode === 'list' ? ' is-active' : ''}`}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                >
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>

          {displayProperties.length === 0 ? (
            <div className="nv-empty-state">
              <h3>No matching homes found</h3>
              <p>Try widening your price range or clearing a few filters.</p>
              <button
                type="button"
                className="nv-btn-outline"
                style={{ marginTop: 12 }}
                onClick={handleClearFilters}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              {featuredProperty && (
                <NuvestaFeaturedCard
                  property={featuredProperty}
                  isSelected={selectedProperty.id === featuredProperty.id}
                  isSaved={savedIds.includes(featuredProperty.id)}
                  onSelect={(p) => setSelectedId(p.id)}
                  onToggleSave={handleToggleSave}
                />
              )}

              <div className={`nv-grid${viewMode === 'list' ? ' is-list' : ''}`}>
                {gridProperties.map((property) => (
                  <NuvestaPropertyCard
                    key={property.id}
                    property={property}
                    isSelected={selectedProperty.id === property.id}
                    isSaved={savedIds.includes(property.id)}
                    onSelect={(p) => setSelectedId(p.id)}
                    onToggleSave={handleToggleSave}
                  />
                ))}
              </div>
            </>
          )}

          <div className="nv-pagination">
            <span className="nv-page-meta">Page {activePage} of 4 · Updated 2m ago</span>
            <div className="nv-page-btns">
              <button
                type="button"
                className="nv-page-btn"
                aria-label="Previous page"
                onClick={() => setActivePage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft size={13} />
              </button>
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`nv-page-btn${activePage === num ? ' is-active' : ''}`}
                  aria-current={activePage === num ? 'page' : undefined}
                  onClick={() => setActivePage(num)}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                className="nv-page-btn"
                aria-label="Next page"
                onClick={() => setActivePage((p) => Math.min(4, p + 1))}
              >
                <ChevronRight size={13} />
              </button>
            </div>
          </div>
        </section>

        <NuvestaDetailPanel
          property={selectedProperty}
          isSaved={savedIds.includes(selectedProperty.id)}
          onToggleSave={handleToggleSave}
          onAction={handleAction}
        />
      </main>
    </div>
  );
};
