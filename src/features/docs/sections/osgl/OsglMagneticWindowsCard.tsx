import React from 'react';
import { Cpu } from 'lucide-react';
import { Card } from '../../../../components/composites';
import { DocsCodeBox } from '../../components/DocsCodeBox';
import { getOsglSpatialHelpersRows } from '../../data/osgl/osglPropsRows';
import { OSGL_MAGNETIC_AND_WINDOW_OPS_SNIPPET } from '../../data/osgl/osglSnippets';
import { OsglPropsTable } from './OsglPropsTable';

export interface OsglMagneticWindowsCardProps {
  isTR: boolean;
}

export const OsglMagneticWindowsCard: React.FC<
  OsglMagneticWindowsCardProps
> = ({ isTR }) => (
  <Card
    id="doc-sec-osgl-magnetic-windows"
    variant="glass"
    padding="md"
    eyebrow={
      isTR ? 'MANYETİK BOŞLUK & PENCERE MOTORU' : 'MAGNETIC MARGIN & WINDOW ENGINE'
    }
    title={
      isTR
        ? 'Manyetik Boşluk (16px / 12px) & Gelişmiş Pencere İşlemleri API'
        : 'Magnetic Margin (16px / 12px) & Advanced Window Operations API'
    }
    subtitle={
      isTR
        ? 'Widget ve pencerelerin birbirine bitişik (flush) yapışmasını engelleyen manyetik hizalama ve 8 yönlü / 7 bölgeli pencere çözücüleri'
        : 'Spatial solvers preventing flush collisions with 16px widget & 12px window magnetic margins, live alignment guides, 8-way resize, and 7 snap zones'
    }
    headerIcon={<Cpu size={19} aria-hidden="true" />}
  >
    <div className="uxu-stack-md">
      <OsglPropsTable rows={getOsglSpatialHelpersRows(isTR)} isTR={isTR} />
      <DocsCodeBox
        title={
          isTR
            ? 'Manyetik Boşluk & Pencere Snap Yardımcıları (TypeScript)'
            : 'Magnetic Margin & Window Snap Helpers (TypeScript)'
        }
        code={OSGL_MAGNETIC_AND_WINDOW_OPS_SNIPPET}
        isTR={isTR}
      />
    </div>
  </Card>
);
