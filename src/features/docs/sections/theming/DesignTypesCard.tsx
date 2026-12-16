import React from 'react';
import { Layers } from 'lucide-react';
import { Badge } from '../../../../components/primitives';
import { Card } from '../../../../components/composites';
import { DESIGN_TYPES, themingSectionStyles } from './themingSection.styles';

export interface DesignTypesCardProps {
  isTR: boolean;
}

export const DesignTypesCard: React.FC<DesignTypesCardProps> = ({ isTR }) => (
  <Card
    id="doc-sec-design-types"
    variant="glass"
    padding="md"
    eyebrow={
      isTR ? 'TASARIM TÜRLERİ & YÜZEY SİSTEMİ' : 'DESIGN TYPES & SURFACE SYSTEM'
    }
    title={
      isTR
        ? '3 Tasarım Türü & Bileşen Yüzey Varyantları'
        : '3 Design Types & Surface Variants'
    }
    subtitle={
      isTR
        ? 'glass • tonal • elevated • outlined — Her bileşen tasarım dilini prop ile değiştirebilir'
        : 'glass • tonal • elevated • outlined — Every component can switch surface language via props'
    }
    headerIcon={<Layers size={19} aria-hidden="true" />}
  >
    <div style={themingSectionStyles.designTypesGrid}>
      {DESIGN_TYPES.map((dt) => (
        <Card key={dt.name} variant={dt.variant} padding="sm" interactive>
          <div style={themingSectionStyles.designTypeHeader}>
            <strong style={themingSectionStyles.designTypeTitle}>{dt.name}</strong>
            <Badge tone="primary" size="xs">
              {dt.badge}
            </Badge>
          </div>
          <p style={themingSectionStyles.designTypeDesc}>
            {isTR ? dt.descTr : dt.descEn}
          </p>
        </Card>
      ))}
    </div>
  </Card>
);
