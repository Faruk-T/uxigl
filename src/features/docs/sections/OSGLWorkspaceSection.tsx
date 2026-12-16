import React from 'react';
import { useDocsI18n } from '../i18n';
import { OsglFeaturePillarsCard } from './osgl/OsglFeaturePillarsCard';
import { OsglMagneticWindowsCard } from './osgl/OsglMagneticWindowsCard';
import { OsglOverviewCard } from './osgl/OsglOverviewCard';
import { OsglPersistenceCard } from './osgl/OsglPersistenceCard';
import { OsglPropsAndModelsCard } from './osgl/OsglPropsAndModelsCard';
import { OsglThemingTableCard } from './osgl/OsglThemingTableCard';

export interface OSGLWorkspaceSectionProps {
  /** Optional override for standalone usage; defaults to `useDocsI18n().isTR`. */
  isTR?: boolean;
}

const OSGLWorkspaceSectionView: React.FC<{ isTR: boolean }> = ({ isTR }) => (
  <div className="uxu-stack-md">
    <OsglOverviewCard isTR={isTR} />
    <OsglPropsAndModelsCard isTR={isTR} />
    <OsglFeaturePillarsCard isTR={isTR} />
    <OsglMagneticWindowsCard isTR={isTR} />
    <OsglThemingTableCard isTR={isTR} />
    <OsglPersistenceCard isTR={isTR} />
  </div>
);

const OSGLWorkspaceSectionWithI18n: React.FC = () => {
  const { isTR } = useDocsI18n();
  return <OSGLWorkspaceSectionView isTR={isTR} />;
};

export const OSGLWorkspaceSection: React.FC<OSGLWorkspaceSectionProps> = ({
  isTR,
}) =>
  isTR === undefined ? (
    <OSGLWorkspaceSectionWithI18n />
  ) : (
    <OSGLWorkspaceSectionView isTR={isTR} />
  );
