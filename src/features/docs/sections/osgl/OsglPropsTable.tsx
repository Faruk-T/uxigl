import React from 'react';
import { Badge } from '../../../../components/primitives';
import type { DocPropRow } from '../../types';
import { osglSectionStyles } from './osglSection.styles';

export interface OsglPropsTableProps {
  rows: DocPropRow[];
  isTR: boolean;
}

export const OsglPropsTable: React.FC<OsglPropsTableProps> = ({
  rows,
  isTR,
}) => (
  <div className="uxu-props-table-scroll">
    <table className="uxu-props-table">
      <thead>
        <tr>
          <th>Prop / Field</th>
          <th>{isTR ? 'Tip' : 'Type'}</th>
          <th>{isTR ? 'Varsayılan' : 'Default'}</th>
          <th>{isTR ? 'Açıklama' : 'Description'}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <td>
              <code className="uxu-prop-name">{row.name}</code>
              {row.required && (
                <Badge
                  tone="danger"
                  size="xs"
                  style={osglSectionStyles.requiredBadge}
                >
                  {isTR ? 'Zorunlu' : 'Required'}
                </Badge>
              )}
            </td>
            <td>
              <code className="uxu-prop-type">{row.type}</code>
            </td>
            <td>
              <code>{row.defaultValue}</code>
            </td>
            <td>{row.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
