import React from 'react';
import { Palette } from 'lucide-react';
import { Card } from '../../../../components/composites';
import { getOsglThemingRows } from '../../data/osgl/osglThemingRows';

export interface OsglThemingTableCardProps {
  isTR: boolean;
}

export const OsglThemingTableCard: React.FC<OsglThemingTableCardProps> = ({
  isTR,
}) => {
  const rows = getOsglThemingRows(isTR);

  return (
    <Card
      id="doc-sec-osgl-theming"
      variant="tonal"
      padding="md"
      eyebrow={isTR ? 'GÖRÜNÜM & WEBGPU' : 'APPEARANCE & WEBGL'}
      title={
        isTR
          ? 'Duvar Kağıtları, Simge Stilleri & Tema Ayarları'
          : 'Wallpapers, Icon Styles & Built-in OS Theme Studio'
      }
      subtitle={
        isTR
          ? 'OSWorkspaceShell her uygulamaya otomatik olarak "os-theme-studio" sistem penceresini ekler'
          : 'OSWorkspaceShell automatically injects the "os-theme-studio" system app into every workspace'
      }
      headerIcon={<Palette size={19} aria-hidden="true" />}
    >
      <div className="uxu-props-table-scroll">
        <table className="uxu-props-table">
          <thead>
            <tr>
              <th>{isTR ? 'Özellik Grubu' : 'Feature Group'}</th>
              <th>{isTR ? 'Desteklenen Değerler' : 'Supported Values'}</th>
              <th>{isTR ? 'Açıklama' : 'Notes'}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.group}>
                <td>
                  <code className="uxu-prop-name">{row.group}</code>
                </td>
                <td>
                  {row.values.map((val, idx) => (
                    <React.Fragment key={val}>
                      {idx > 0 ? row.separator : null}
                      <code>{val}</code>
                    </React.Fragment>
                  ))}
                </td>
                <td>{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
