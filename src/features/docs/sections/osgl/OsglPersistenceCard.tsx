import React from 'react';
import { Cpu, Database, Sparkles } from 'lucide-react';
import { Badge } from '../../../../components/primitives';
import { Card } from '../../../../components/composites';
import { DocsCodeBox } from '../../components/DocsCodeBox';
import { OSGL_WIDGET_PERSISTENCE_SNIPPET } from '../../data/osgl/osglSnippets';
import { osglSectionStyles } from './osglSection.styles';

export interface OsglPersistenceCardProps {
  isTR: boolean;
}

export const OsglPersistenceCard: React.FC<OsglPersistenceCardProps> = ({
  isTR,
}) => (
  <Card
    id="doc-sec-osgl-storage"
    variant="glass"
    padding="md"
    eyebrow={isTR ? 'KALICILIK & YARDIMCI API' : 'PERSISTENCE & HELPERS'}
    title={
      isTR
        ? 'Kapsamlı Durum Kalıcılığı & Widget Veri Yardımcıları'
        : 'Scoped State Persistence & Widget Data Helpers'
    }
    subtitle={
      isTR
        ? 'Her uygulama kendi storageScopeKey alanı altında pencereleri, klasörleri, Dock sıralamasını ve widget ayarlarını saklar'
        : 'Each workspace persists windows, folders, Dock order, and widget prefs under its own storageScopeKey'
    }
    headerIcon={<Database size={19} aria-hidden="true" />}
  >
    <div className="uxu-stack-md">
      <div className="uxu-stage-row" style={osglSectionStyles.badgeRow}>
        <Badge tone="info" size="sm">
          <Cpu size={13} style={osglSectionStyles.badgeIcon} aria-hidden="true" />
          osWasmEngine
        </Badge>
        <Badge tone="primary" size="sm">
          <Sparkles
            size={13}
            style={osglSectionStyles.badgeIcon}
            aria-hidden="true"
          />
          FocusTimerWidget
        </Badge>
        <Badge tone="success" size="sm">
          uxu.osgl.state.v4.&lt;scope&gt;
        </Badge>
        <Badge tone="warning" size="sm">
          uxu.osgl.widget.v2.&lt;scope&gt;.&lt;widget&gt;
        </Badge>
      </div>

      <DocsCodeBox
        title={
          isTR
            ? 'Durum ve Widget Verisi Okuma / Yazma'
            : 'Reading & Writing Scoped OSGL & Widget Data'
        }
        code={OSGL_WIDGET_PERSISTENCE_SNIPPET}
        isTR={isTR}
      />
    </div>
  </Card>
);
