import React from 'react';
import { DesignInstallCarousel } from './getting-started/DesignInstallCarousel';
import { InstallAndProviderCards } from './getting-started/InstallAndProviderCards';
import { LatestUpdatesCard } from './getting-started/LatestUpdatesCard';
import { LayersAndModulesCard } from './getting-started/LayersAndModulesCard';
import { LiveStarterCard } from './getting-started/LiveStarterCard';
import { ShellScopingConfigCard } from './theming/ShellScopingConfigCard';

export interface GettingStartedSectionProps {
  isTR: boolean;
}

export const GettingStartedSection: React.FC<GettingStartedSectionProps> = ({
  isTR,
}) => (
  <div className="uxu-stack-md">
    <InstallAndProviderCards isTR={isTR} />
    <DesignInstallCarousel isTR={isTR} />
    <LiveStarterCard isTR={isTR} />
    <LatestUpdatesCard isTR={isTR} />
    <ShellScopingConfigCard isTR={isTR} />
    <LayersAndModulesCard isTR={isTR} />
  </div>
);
