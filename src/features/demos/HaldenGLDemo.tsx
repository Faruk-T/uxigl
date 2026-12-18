import React, { useMemo, useState } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './halden/halden.css';
import {
  HALDEN_ENGINEERS,
  HALDEN_KPIS_BY_RANGE,
  HALDEN_NIGHT_PAGES,
  HALDEN_RANGES,
  HALDEN_ROTATIONS,
} from './halden/data';
import { HaldenSidebar } from './halden/HaldenSidebar';
import { HaldenHeader } from './halden/HaldenHeader';
import { HaldenKpiStrip } from './halden/HaldenKpiStrip';
import { HaldenFairnessChart } from './halden/HaldenFairnessChart';
import { HaldenNightsCard } from './halden/HaldenNightsCard';
import { HaldenBottomGrid } from './halden/HaldenBottomGrid';
import type { HaldenNavId, HaldenRangeId, HaldenRotationId } from './halden/types';

export interface HaldenGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
}

const NAV_TITLES: Record<HaldenNavId, string> = {
  overview: 'Overview',
  rota: 'Rota Schedule',
  pages: 'Night Pages',
  swaps: 'Shift Swaps',
  fairness: 'Fairness',
  team: 'On-Call Team',
  reports: 'Fairness Reports',
  settings: 'Rotation Settings',
};

export const HaldenGLDemo: React.FC<HaldenGLDemoProps> = ({ onNavigate }) => {
  const { resolvedMode } = useTheme();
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

  const { notify } = useToast();
  const [activeNav, setActiveNav] = useState<HaldenNavId>('fairness');
  const [activeRotation, setActiveRotation] = useState<HaldenRotationId>('platform');
  const [range, setRange] = useState<HaldenRangeId>('12w');
  const [searchQuery, setSearchQuery] = useState('');
  const [swapApplied, setSwapApplied] = useState(false);
  const [swapSkipped, setSwapSkipped] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const rotationMeta =
    HALDEN_ROTATIONS.find((r) => r.id === activeRotation) ?? HALDEN_ROTATIONS[0];
  const rangeMeta =
    HALDEN_RANGES.find((r) => r.id === range) ?? HALDEN_RANGES[1];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPages = useMemo(() => {
    if (!normalizedQuery) return HALDEN_NIGHT_PAGES;
    return HALDEN_NIGHT_PAGES.filter(
      (p) =>
        p.alert.toLowerCase().includes(normalizedQuery) ||
        p.service.toLowerCase().includes(normalizedQuery) ||
        p.engineerName.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredEngineers = useMemo(() => {
    if (!normalizedQuery) return HALDEN_ENGINEERS;
    const matched = HALDEN_ENGINEERS.filter((e) =>
      e.name.toLowerCase().includes(normalizedQuery)
    );
    return matched.length > 0 ? matched : HALDEN_ENGINEERS;
  }, [normalizedQuery]);

  return (
    <div
      className={`halden-root${isDark ? ' halden-root--dark' : ''}`}
      data-testid="halden-demo"
    >
      <div className="halden-frame">
        <HaldenSidebar
          activeNav={activeNav}
          activeRotation={activeRotation}
          searchQuery={searchQuery}
          mobileOpen={mobileOpen}
          onSelectNav={setActiveNav}
          onSelectRotation={setActiveRotation}
          onSearchChange={setSearchQuery}
          onCloseMobile={() => setMobileOpen(false)}
          onBrandClick={() => onNavigate?.('landing', 'home')}
        />

        <main className="halden-main">
          <HaldenHeader
            title={NAV_TITLES[activeNav]}
            subtitle={`${rotationMeta.workspaceName}, ${rangeMeta.subtitleRange}`}
            range={range}
            onRangeChange={setRange}
            onExport={() =>
              notify({
                title: 'Fairness Report Exported',
                description: `${rotationMeta.workspaceName} (${rangeMeta.label}) saved as CSV.`,
                tone: 'info',
              })
            }
            onOpenMobileMenu={() => setMobileOpen(true)}
          />

          <HaldenKpiStrip
            items={HALDEN_KPIS_BY_RANGE[range]}
            swapApplied={swapApplied}
          />

          <div className="halden-two-col">
            <HaldenFairnessChart swapApplied={swapApplied} />
            <HaldenNightsCard
              engineers={filteredEngineers}
              swapApplied={swapApplied}
            />
          </div>

          <HaldenBottomGrid
            pages={filteredPages}
            swapApplied={swapApplied}
            swapSkipped={swapSkipped}
            onApplySwap={() => {
              setSwapApplied(true);
              setSwapSkipped(false);
              notify({
                title: 'Swap Applied — Score 0.98',
                description: 'Saturday night shifted from Marta K. to Lin Zhou.',
                tone: 'success',
              });
            }}
            onSkipSwap={() => {
              setSwapSkipped(true);
              setSwapApplied(false);
            }}
            onResetSwap={() => {
              setSwapApplied(false);
              setSwapSkipped(false);
            }}
          />
        </main>
      </div>
    </div>
  );
};
