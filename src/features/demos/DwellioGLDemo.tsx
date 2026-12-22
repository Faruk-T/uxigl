import React, { useEffect, useMemo, useState } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { LiquidGlassProvider } from '../../providers/LiquidGlassContext';
import './dwellio/styles/tokens.css';
import './dwellio/styles/layout.css';
import './dwellio/styles/sections.css';
import './dwellio/styles/responsive.css';
import { DWELLIO_RESIDENCES } from './dwellio/data';
import { DwellioAbout } from './dwellio/components/DwellioAbout';
import { DwellioFaq } from './dwellio/components/DwellioFaq';
import { DwellioFeatures } from './dwellio/components/DwellioFeatures';
import { DwellioFooter } from './dwellio/components/DwellioFooter';
import { DwellioHero } from './dwellio/components/DwellioHero';
import { DwellioNavbar } from './dwellio/components/DwellioNavbar';
import { DwellioPropertyModal } from './dwellio/components/DwellioPropertyModal';
import { DwellioResidences } from './dwellio/components/DwellioResidences';
import { DwellioTestimonials } from './dwellio/components/DwellioTestimonials';
import type {
  DwellioResidenceItem,
  DwellioSearchFilter,
  DwellioThemeMode,
} from './dwellio/types';

export interface DwellioGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
}

const DEFAULT_FILTER: DwellioSearchFilter = {
  query: '',
  propertyType: 'all',
  priceRange: 'all',
};

function matchesPriceRange(price: number, range: DwellioSearchFilter['priceRange']): boolean {
  if (range === 'under-500k') return price < 500000;
  if (range === '500k-750k') return price >= 500000 && price <= 750000;
  if (range === 'over-750k') return price > 750000;
  return true;
}

export const DwellioGLDemo: React.FC<DwellioGLDemoProps> = () => {
  const { preferences, resolvedMode, toggleMode, setMode } = useTheme();
  const [activeNav, setActiveNav] = useState('home');
  const [filter, setFilter] = useState<DwellioSearchFilter>(DEFAULT_FILTER);
  const [showAllProperties, setShowAllProperties] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());
  const [selectedResidence, setSelectedResidence] = useState<DwellioResidenceItem | null>(null);

  const forcedTheme =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('theme')
      : null;

  useEffect(() => {
    if ((forcedTheme === 'light' || forcedTheme === 'dark') && resolvedMode !== forcedTheme) {
      setMode(forcedTheme);
    }
  }, [forcedTheme, resolvedMode, setMode]);

  const theme: DwellioThemeMode =
    forcedTheme === 'dark'
      ? 'dark'
      : forcedTheme === 'light'
      ? 'light'
      : resolvedMode === 'dark'
      ? 'dark'
      : 'light';

  const hasActiveFilter =
    filter.query.trim().length > 0 ||
    filter.propertyType !== 'all' ||
    filter.priceRange !== 'all';

  const visibleResidences = useMemo(() => {
    const q = filter.query.trim().toLowerCase();
    const filtered = DWELLIO_RESIDENCES.filter((item) => {
      if (filter.propertyType !== 'all' && item.type !== filter.propertyType) return false;
      if (!matchesPriceRange(item.price, filter.priceRange)) return false;
      if (q && !`${item.title} ${item.location}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (showAllProperties || hasActiveFilter) return filtered;
    return filtered.filter((item) => item.featured);
  }, [filter, showAllProperties, hasActiveFilter]);

  const scrollToResidences = () => {
    setActiveNav('properties');
    document.getElementById('dwellio-residences')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <LiquidGlassProvider active={Boolean(preferences.webglEnabled && !preferences.reducedMotion)}>
      <div
        className="dw-demo-root"
        data-dw-theme={theme}
        data-testid="dwellio-demo"
      >
        <DwellioNavbar
          theme={theme}
          activeNav={activeNav}
          onSelectNav={setActiveNav}
          onToggleTheme={toggleMode}
          onGetStarted={scrollToResidences}
        />
        <main>
          <DwellioHero
            filter={filter}
            onChangeFilter={setFilter}
            onSearchSubmit={scrollToResidences}
            onExploreClick={scrollToResidences}
          />
          <DwellioAbout />
          <DwellioFeatures />
          <DwellioResidences
            residences={visibleResidences}
            showAll={showAllProperties}
            favorites={favorites}
            onToggleShowAll={() => setShowAllProperties((prev) => !prev)}
            onToggleFavorite={handleToggleFavorite}
            onSelectResidence={setSelectedResidence}
            onResetFilters={() => setFilter(DEFAULT_FILTER)}
          />
          <DwellioTestimonials />
          <DwellioFaq />
        </main>
        <DwellioFooter />
        <DwellioPropertyModal
          residence={selectedResidence}
          onClose={() => setSelectedResidence(null)}
        />
      </div>
    </LiquidGlassProvider>
  );
};
