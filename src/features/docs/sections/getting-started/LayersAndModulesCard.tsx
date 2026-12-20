import React from 'react';
import { Card } from '../../../../components/composites';

export interface LayersAndModulesCardProps {
  isTR: boolean;
}

export const LayersAndModulesCard: React.FC<LayersAndModulesCardProps> = ({
  isTR,
}) => (
  <Card
    variant="tonal"
    padding="md"
    title={isTR ? 'Katmanlar & Modül Yapısı' : 'Layers & Module Architecture'}
    subtitle="Core Contracts → Tokens & Services → Primitives → Composites → Showcases"
  >
    <div id="doc-sec-solid" className="uxu-props-table-scroll">
      <table className="uxu-props-table">
        <thead>
          <tr>
            <th>{isTR ? 'Katman' : 'Layer'}</th>
            <th>{isTR ? 'Dizin / Dosyalar' : 'Directory / Files'}</th>
            <th>{isTR ? 'Sorumluluk' : 'Responsibility'}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code className="uxu-prop-name">Core Contracts</code></td>
            <td><code>src/core/contracts/*</code></td>
            <td>{isTR ? 'Tema, navigasyon, bildirim ve bileşen TypeScript sözleşmeleri.' : 'TypeScript contracts for theme, nav, toast, and components.'}</td>
          </tr>
          <tr>
            <td><code className="uxu-prop-name">Tokens &amp; Services</code></td>
            <td><code>src/core/tokens/*, services/*</code></td>
            <td>{isTR ? '6 palet, 8 yazı tipi, CSS motoru, yönlendirme ve depolama adaptörü.' : '6 palettes, 8 font presets, CSS engine, routing, and storage.'}</td>
          </tr>
          <tr>
            <td><code className="uxu-prop-name">Primitives</code></td>
            <td><code>src/components/primitives/*</code></td>
            <td>{isTR ? 'Button, Input, Select, CurrencyInput, Switch, Badge, Avatar vb. atomlar.' : 'Atomic form controls, badges, chips, avatars, and icons.'}</td>
          </tr>
          <tr>
            <td><code className="uxu-prop-name">Composites</code></td>
            <td><code>src/components/composites/*</code></td>
            <td>{isTR ? 'Card, Modal, Sidebar, TopHeader, DataTable, SheetGL, FileManGL, Calendar, Messenger.' : 'Cards, modals, shell, DataTable, SheetGL, FileManGL, Calendar, Messenger.'}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </Card>
);

