import React, { useMemo, useState } from 'react';
import { Layers } from 'lucide-react';
import {
  UxiFinderHeaderBar,
  UxiFinderSidebar,
  type UxiFinderGroupSpec,
  type UxiFinderItemSpec,
} from './UxiFinderSidebar';

export interface UxiModuleTabSpec<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  icon?: React.ReactNode;
  group?: string;
  accentHex?: string;
}

export interface UxiModuleFinderLayoutProps<T extends string = string> {
  moduleTitle: string;
  moduleIcon?: React.ReactNode;
  moduleGradient?: string;
  defaultGroupTitle?: string;
  tabs: ReadonlyArray<UxiModuleTabSpec<T>>;
  active: T;
  onChange: (id: T) => void;
  activeTitle?: string;
  titleBadgesSlot?: React.ReactNode;
  actionsSlot?: React.ReactNode;
  sidebarWidth?: number;
  children: React.ReactNode;
}

const UXI_SQUIRCLE_PALETTE: ReadonlyArray<{ hex: string; grad: string }> = [
  { hex: '#0284c7', grad: 'linear-gradient(135deg, #0284c7, #2563eb)' },
  { hex: '#059669', grad: 'linear-gradient(135deg, #10b981, #059669)' },
  { hex: '#7c3aed', grad: 'linear-gradient(135deg, #7c3aed, #6d28d9)' },
  { hex: '#d97706', grad: 'linear-gradient(135deg, #f59e0b, #d97706)' },
  { hex: '#4f46e5', grad: 'linear-gradient(135deg, #4f46e5, #3730a3)' },
  { hex: '#0d9488', grad: 'linear-gradient(135deg, #14b8a6, #0d9488)' },
];

function parseTabLabelAndCount(rawLabel: string, explicitCount?: number): { cleanLabel: string; count?: number } {
  let clean = rawLabel.replace(/^\d+\.\s*/, '').trim();
  let parsedCount = explicitCount;
  const trailingCountMatch = clean.match(/^(.*?)\s*\((\d+)\)$/);
  if (trailingCountMatch) {
    clean = trailingCountMatch[1].trim();
    if (parsedCount === undefined) {
      parsedCount = Number(trailingCountMatch[2]);
    }
  }
  return { cleanLabel: clean, count: parsedCount };
}

export function UxiModuleFinderLayout<T extends string = string>({
  moduleTitle,
  moduleIcon,
  moduleGradient = 'linear-gradient(135deg, #2563eb, #1d4ed8)',
  defaultGroupTitle = 'Bölümler',
  tabs,
  active,
  onChange,
  activeTitle,
  titleBadgesSlot,
  actionsSlot,
  sidebarWidth = 228,
  children,
}: UxiModuleFinderLayoutProps<T>) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const { groups, resolvedActiveTitle } = useMemo(() => {
    const groupMap = new Map<string, UxiFinderItemSpec<T>[]>();
    let activeLabel = moduleTitle;

    tabs.forEach((tab, idx) => {
      const palette = UXI_SQUIRCLE_PALETTE[idx % UXI_SQUIRCLE_PALETTE.length];
      const hex = tab.accentHex ?? palette.hex;
      const grad = tab.accentHex ? `linear-gradient(135deg, ${hex}, ${hex})` : palette.grad;
      const { cleanLabel, count } = parseTabLabelAndCount(tab.label, tab.count);
      if (tab.id === active) {
        activeLabel = cleanLabel;
      }
      const groupKey = tab.group ?? defaultGroupTitle;
      if (!groupMap.has(groupKey)) groupMap.set(groupKey, []);
      groupMap.get(groupKey)!.push({
        id: tab.id,
        label: cleanLabel,
        count,
        showZeroCount: count !== undefined,
        accentHex: hex,
        accentSoftBg: `color-mix(in srgb, ${hex} 13%, transparent)`,
        accentGradient: grad,
        icon: tab.icon ?? <Layers size={13.5} />,
        role: 'tab',
      });
    });

    const builtGroups: UxiFinderGroupSpec<T>[] = Array.from(groupMap.entries()).map(([title, items]) => ({
      title: title || undefined,
      items,
    }));

    return { groups: builtGroups, resolvedActiveTitle: activeTitle ?? activeLabel };
  }, [tabs, active, activeTitle, moduleTitle, defaultGroupTitle]);

  return (
    <article
      className="uxu-finder-layout osgl-finder-grid-host"
      style={{
        padding: 0,
        border: '1px solid var(--border, var(--uxu-border-subtle, rgba(148, 163, 184, 0.22)))',
        borderRadius: 15,
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: sidebarCollapsed ? 'minmax(0, 1fr)' : `${sidebarWidth}px minmax(0, 1fr)`,
        minHeight: 'max(460px, calc(var(--osgl-win-body-h, 540px) - 28px))',
        background: 'var(--surface, var(--uxu-surface-elevated, #ffffff))',
      }}
    >
      {!sidebarCollapsed && (
        <UxiFinderSidebar<T>
          ariaLabel={`${moduleTitle} Bölümleri`}
          moduleTitle={moduleTitle}
          moduleIcon={moduleIcon ?? <Layers size={15} />}
          moduleGradient={moduleGradient}
          activeId={active}
          onSelect={onChange}
          width={sidebarWidth}
          navRole="tablist"
          groups={groups}
        />
      )}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          background: 'var(--canvas, var(--uxu-bg-canvas, #f4f6fb))',
        }}
      >
        <UxiFinderHeaderBar
          title={resolvedActiveTitle}
          sidebarOpen={!sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed((v) => !v)}
          titleBadgesSlot={titleBadgesSlot}
          actionsSlot={actionsSlot}
        />

        <div style={{ padding: '14px 16px 20px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1, minWidth: 0 }}>
          {children}
        </div>
      </div>
    </article>
  );
}
