import React, { useEffect, useState } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { LiquidGlassProvider } from '../../providers/LiquidGlassContext';
import './cloudsync/styles/tokens.css';
import './cloudsync/styles/layout.css';
import './cloudsync/styles/sections.css';
import './cloudsync/styles/responsive.css';
import { CloudSyncCtaBanner } from './cloudsync/components/CloudSyncCtaBanner';
import { CloudSyncFeatures } from './cloudsync/components/CloudSyncFeatures';
import { CloudSyncFooter } from './cloudsync/components/CloudSyncFooter';
import { CloudSyncHero } from './cloudsync/components/CloudSyncHero';
import { CloudSyncLogos } from './cloudsync/components/CloudSyncLogos';
import { CloudSyncModal } from './cloudsync/components/CloudSyncModal';
import { CloudSyncNavbar } from './cloudsync/components/CloudSyncNavbar';
import { CloudSyncWhySection } from './cloudsync/components/CloudSyncWhySection';
import type { CloudSyncModalKind, CloudSyncThemeMode } from './cloudsync/types';

export interface CloudSyncGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
}

export const CloudSyncGLDemo: React.FC<CloudSyncGLDemoProps> = () => {
  const { preferences, resolvedMode, toggleMode, setMode } = useTheme();
  const isQualityMode = Boolean(preferences.webglEnabled && !preferences.reducedMotion);
  const [modal, setModal] = useState<CloudSyncModalKind | null>(null);

  const forcedTheme =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('theme')
      : null;

  useEffect(() => {
    if ((forcedTheme === 'light' || forcedTheme === 'dark') && resolvedMode !== forcedTheme) {
      setMode(forcedTheme);
    }
  }, [forcedTheme, resolvedMode, setMode]);

  const theme: CloudSyncThemeMode =
    forcedTheme === 'dark'
      ? 'dark'
      : forcedTheme === 'light'
      ? 'light'
      : resolvedMode === 'dark'
      ? 'dark'
      : 'light';

  return (
    <LiquidGlassProvider active={isQualityMode}>
      <div
        className="cs-demo-root"
        data-cs-theme={theme}
        data-testid="cloudsync-demo"
      >
        <CloudSyncNavbar
          theme={theme}
          onToggleTheme={toggleMode}
          onOpenTrial={() => setModal({ type: 'trial' })}
        />
        <main>
          <CloudSyncHero
            onStartFree={() => setModal({ type: 'trial' })}
            onWatchVideo={() => setModal({ type: 'video' })}
          />
          <CloudSyncLogos />
          <CloudSyncWhySection />
          <CloudSyncFeatures
            onSelectFeature={(feature) => setModal({ type: 'feature', feature })}
          />
          <CloudSyncCtaBanner
            onStartFree={() => setModal({ type: 'trial' })}
            onLearnMore={() => setModal({ type: 'video' })}
          />
        </main>
        <CloudSyncFooter />
        <CloudSyncModal modal={modal} onClose={() => setModal(null)} />
      </div>
    </LiquidGlassProvider>
  );
};
