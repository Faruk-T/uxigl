import React from 'react';
import { AppWindow } from 'lucide-react';
import { Card } from '../../../../components/composites';
import {
  getOsglAppModelRows,
  getOsglShellPropsRows,
} from '../../data/osgl/osglPropsRows';
import { OsglPropsTable } from './OsglPropsTable';
import { osglSectionStyles } from './osglSection.styles';

export interface OsglPropsAndModelsCardProps {
  isTR: boolean;
}

export const OsglPropsAndModelsCard: React.FC<OsglPropsAndModelsCardProps> = ({
  isTR,
}) => (
  <Card
    id="doc-sec-osgl-props"
    variant="glass"
    padding="md"
    eyebrow={isTR ? 'API SÖZLEŞMELERİ' : 'API CONTRACTS'}
    title={
      isTR
        ? 'OSWorkspaceShellProps & OSWorkspaceApp Referansı'
        : 'OSWorkspaceShellProps & OSWorkspaceApp Reference'
    }
    subtitle={
      isTR
        ? 'Yeni bir uygulamaya OSGL’nin tüm yeteneklerini geçirmek için desteklenen tüm prop ve uygulama alanları'
        : 'Every prop and app-descriptor field supported by OSWorkspaceShell'
    }
    headerIcon={<AppWindow size={19} aria-hidden="true" />}
  >
    <div className="uxu-stack-md">
      <div>
        <div
          className="uxu-field__label"
          style={osglSectionStyles.fieldLabelSpaced}
        >
          OSWorkspaceShellProps
        </div>
        <OsglPropsTable rows={getOsglShellPropsRows(isTR)} isTR={isTR} />
      </div>

      <div>
        <div
          className="uxu-field__label"
          style={osglSectionStyles.fieldLabelSpaced}
        >
          OSWorkspaceApp
        </div>
        <OsglPropsTable rows={getOsglAppModelRows(isTR)} isTR={isTR} />
      </div>
    </div>
  </Card>
);
