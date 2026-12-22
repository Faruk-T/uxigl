import React, { useEffect, useMemo, useState } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { LiquidGlassProvider } from '../../providers/LiquidGlassContext';
import './livacord/styles/tokens.css';
import './livacord/styles/base.css';
import './livacord/styles/layout.css';
import './livacord/styles/sections.css';
import './livacord/styles/hero-fx.css';
import './livacord/styles/mobile.css';
import { Footer } from './livacord/components/layout/Footer';
import { Navbar } from './livacord/components/layout/Navbar';
import { ArchitectureSection } from './livacord/components/sections/ArchitectureSection';
import { CtaSection } from './livacord/components/sections/CtaSection';
import { DualModeSection } from './livacord/components/sections/DualModeSection';
import { FaqSection } from './livacord/components/sections/FaqSection';
import { FeaturesSection } from './livacord/components/sections/FeaturesSection';
import { HeroSection } from './livacord/components/sections/HeroSection';
import { MockupGallerySection } from './livacord/components/sections/MockupGallerySection';
import { CONTENT_EN } from './livacord/content.en';
import { CONTENT_TR } from './livacord/content.tr';
import { useCopySnippet } from './livacord/hooks/useCopySnippet';
import type { LocaleCode, ThemeMode } from './livacord/types';

export interface LivaCordGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
}

const CONTENT_BY_LOCALE = {
  tr: CONTENT_TR,
  en: CONTENT_EN,
};

export const LivaCordGLDemo: React.FC<LivaCordGLDemoProps> = () => {
  const { preferences, resolvedMode, toggleMode, setMode } = useTheme();
  const [locale, setLocale] = useState<LocaleCode>('tr');

  const forcedTheme =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('theme')
      : null;

  useEffect(() => {
    if ((forcedTheme === 'light' || forcedTheme === 'dark') && resolvedMode !== forcedTheme) {
      setMode(forcedTheme);
    }
  }, [forcedTheme, resolvedMode, setMode]);
  const theme: ThemeMode =
    forcedTheme === 'dark'
      ? 'dark'
      : forcedTheme === 'light'
      ? 'light'
      : resolvedMode === 'dark'
      ? 'dark'
      : 'light';

  const content = useMemo(() => CONTENT_BY_LOCALE[locale], [locale]);
  const { copiedKey, copyText } = useCopySnippet(content.ui.copyToastTitle);

  return (
    <LiquidGlassProvider active={Boolean(preferences.webglEnabled && !preferences.reducedMotion)}>
      <div
        className="lc-demo-root"
        data-lc-theme={theme}
        data-testid="livacord-demo"
      >
        <Navbar
          links={content.navLinks}
          ui={content.ui}
          theme={theme}
          locale={locale}
          onToggleTheme={toggleMode}
          onSwitchLocale={setLocale}
        />
        <main>
          <HeroSection ui={content.ui} theme={theme} metrics={content.heroMetrics} />
          <FeaturesSection heading={content.ui.featuresHeading} features={content.features} />
          <DualModeSection
            ui={content.ui}
            theme={theme}
            modes={content.deploymentModes}
            copiedKey={copiedKey}
            onCopy={copyText}
          />
          <MockupGallerySection ui={content.ui} theme={theme} slides={content.mockupSlides} />
          <ArchitectureSection
            ui={content.ui}
            layers={content.architectureLayers}
            techStack={content.techStack}
            quickStartCommand={content.quickStartCommand}
            copiedKey={copiedKey}
            onCopy={copyText}
          />
          <FaqSection heading={content.ui.faqHeading} items={content.faqItems} />
          <CtaSection ui={content.ui} />
        </main>
        <Footer ui={content.ui} />
      </div>
    </LiquidGlassProvider>
  );
};
