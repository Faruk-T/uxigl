import React, { memo, useState } from 'react';
import { SheetGLGridAdapter } from '../../../../components/composites/SheetGLGridAdapter/SheetGLGridAdapter';
import { FileManGLExplorerAdapter } from '../../../../components/composites/FileManGLExplorerAdapter/FileManGLExplorerAdapter';
import { Calendar } from '../../../../components/composites/Calendar';
import { Messenger } from '../../../../components/composites/Messenger';
import { Reports } from '../../../../components/composites/Reports';
import { AnalyticsDashboardView } from '../../../showcase/AnalyticsDashboardView';
import {
  AdminSubViews,
  type ExtendedAdminViewId,
} from '../../../showcase/AdminSubViews';
import { KanbanPage } from '../../../showcase/pages';
import { EnterpriseSettingsPage } from '../../../showcase/EnterpriseSettingsPage';
import { InteractivePlayground } from '../../../playground/InteractivePlayground';

const ADMIN_IDS = new Set<ExtendedAdminViewId>([
  'users',
  'products',
  'forms',
  'security',
]);

/**
 * ============================================================================
 * IsoGL — REAL UXIGL / OSGL MODULE CONTENT RENDERER
 * ============================================================================
 * Renders the genuine interactive uxiGL modules inside IsoGL's OSGL windows
 * (Analytics, SheetGL, FileManGL, Calendar, Messenger, Reports, Kanban,
 * Products, Orders, Users, Forms, Interactive UI Playground).
 */
export const IsoOSModuleContent = memo(function IsoOSModuleContent({
  osglAppId,
}: {
  osglAppId: string;
}) {
  const [selectedComponentId, setSelectedComponentId] = useState('button');

  if (osglAppId === 'overview' || osglAppId === 'analytics') {
    return <AnalyticsDashboardView />;
  }

  if (osglAppId === 'reports') {
    return <Reports locale="tr" storageKey="uxigl.isogl.reports.v1" />;
  }

  if (
    osglAppId === 'datatable-statcard' ||
    osglAppId === 'analytics-telemetry' ||
    osglAppId === 'crm-orders'
  ) {
    return (
      <div style={{ width: '100%', height: '100%', minHeight: 380 }}>
        <SheetGLGridAdapter
          datasetPreset={
            osglAppId === 'analytics-telemetry'
              ? 'cloud-telemetry'
              : 'finance-erp'
          }
          height="100%"
        />
      </div>
    );
  }

  if (osglAppId === 'filemangl-explorer' || osglAppId === 'file-manager') {
    return (
      <div style={{ width: '100%', height: '100%', minHeight: 380 }}>
        <FileManGLExplorerAdapter height="100%" enableDetailsInspector={false} />
      </div>
    );
  }

  if (osglAppId === 'elements-overview' || osglAppId === 'components') {
    return (
      <InteractivePlayground
        selectedComponentId={selectedComponentId}
        onSelectComponent={setSelectedComponentId}
        onOpenCommandPalette={() => {}}
      />
    );
  }

  if (osglAppId === 'messages') {
    return (
      <div style={{ width: '100%', height: '100%', minHeight: 380 }}>
        <Messenger
          locale="tr"
          height="100%"
          storageKey="uxigl.isogl.messenger.v1"
          style={{ borderRadius: 0, border: 'none' }}
        />
      </div>
    );
  }

  if (osglAppId === 'calendar') {
    return <Calendar locale="tr" storageKey="uxigl.isogl.calendar.v1" />;
  }

  if (osglAppId === 'page-kanban') {
    return <KanbanPage />;
  }

  if (osglAppId === 'settings') {
    return <EnterpriseSettingsPage />;
  }

  if (osglAppId === 'commerce') {
    return (
      <AdminSubViews
        viewId="products"
        onSelectElementComponent={setSelectedComponentId}
      />
    );
  }

  if (ADMIN_IDS.has(osglAppId as ExtendedAdminViewId)) {
    return (
      <AdminSubViews
        viewId={osglAppId as ExtendedAdminViewId}
        onSelectElementComponent={setSelectedComponentId}
      />
    );
  }

  return null;
});
