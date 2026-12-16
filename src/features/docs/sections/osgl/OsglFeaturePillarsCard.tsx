import React from 'react';
import { Layers } from 'lucide-react';
import { Badge } from '../../../../components/primitives';
import { Card } from '../../../../components/composites';
import { OSGL_FEATURE_PILLARS } from '../../data/osgl/osglFeaturePillars';
import { osglSectionStyles } from './osglSection.styles';

export interface OsglFeaturePillarsCardProps {
  isTR: boolean;
}

export const OsglFeaturePillarsCard: React.FC<OsglFeaturePillarsCardProps> = ({
  isTR,
}) => (
  <Card
    id="doc-sec-osgl-features-matrix"
    variant="glass"
    padding="md"
    eyebrow={isTR ? 'TÜM OSGL ÖZELLİKLERİ' : 'ALL OSGL CAPABILITIES'}
    title={
      isTR
        ? 'Bir OSGL Çalışma Alanında Neler Var? (6 Ana Modül)'
        : 'What Is Included in an OSGL Workspace? (6 Core Pillars)'
    }
    subtitle={
      isTR
        ? 'Pencere yönetiminden masaüstü klasörlerine, Dock büyütmeden WebGL duvar kağıtlarına kadar tüm yerleşik özellikler'
        : 'From WASM window tiling and desktop folders to Dock magnification, widgets, and WebGL wallpapers'
    }
    headerIcon={<Layers size={19} aria-hidden="true" />}
  >
    <div style={osglSectionStyles.pillarsGrid}>
      {OSGL_FEATURE_PILLARS.map((pillar) => (
        <div
          key={pillar.id}
          id={`doc-sec-osgl-${pillar.id}`}
          style={osglSectionStyles.pillarCard}
        >
          <div style={osglSectionStyles.pillarHeader}>
            <strong style={osglSectionStyles.pillarTitle}>
              {isTR ? pillar.titleTr : pillar.titleEn}
            </strong>
            <Badge tone="primary" size="xs">
              {pillar.badge}
            </Badge>
          </div>
          <p style={osglSectionStyles.pillarSummary}>
            {isTR ? pillar.summaryTr : pillar.summaryEn}
          </p>
          <ul style={osglSectionStyles.pillarBullets}>
            {(isTR ? pillar.bulletsTr : pillar.bulletsEn).map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Card>
);
