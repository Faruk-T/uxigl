// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';

vi.mock('sheetgl', () => ({
  ColumnTypeRegistry: {
    has: () => false,
    register: vi.fn(),
  },
  ensureMaterialSymbolsLoaded: vi.fn(),
  SheetGL: (props: any) => (
    <div
      data-testid="mock-sheetgl-icons"
      data-rows={props.dataSource?.length ?? 0}
      data-cols={props.columns?.length ?? 0}
    >
      {(props.dataSource ?? []).slice(0, 5).map((row: any) => (
        <button
          key={row.id}
          type="button"
          onClick={() => props.onCellClick?.({ row })}
          onDoubleClick={() => props.onRowDoubleClick?.(row, 0)}
        >
          {row.name}
        </button>
      ))}
    </div>
  ),
}));

import {
  sanitizePersistedFolders,
  updateDesktopFolderIconState,
} from '../../src/features/osgl/desktopFoldersAndDock';
import { DesktopFolderTile } from '../../src/features/osgl/DesktopFolderTile';
import { FolderIconPickerModal } from '../../src/features/osgl/FolderIconPickerModal';
import { ALL_ICON_NAMES } from '../../src/features/osgl/iconCatalog';
import type { DesktopFolder, OSWorkspaceApp } from '../../src/features/osgl/types';

const SAMPLE_APPS: OSWorkspaceApp[] = [
  {
    id: 'app-1',
    label: 'Finans',
    shortLabel: 'Finans',
    googleIcon: 'payments',
    category: 'Finans',
    gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
  },
  {
    id: 'app-2',
    label: 'Rapor',
    shortLabel: 'Rapor',
    googleIcon: 'bar_chart',
    category: 'Analiz',
    gradient: 'linear-gradient(135deg, #10b981, #047857)',
  },
];

describe('OSGL Folder Icon & Color Picker', () => {
  it('persists and sanitizes iconMode, googleIcon, color, and iconColor', () => {
    const allowed = new Set(['app-1', 'app-2']);
    const sanitized = sanitizePersistedFolders(
      [
        {
          id: 'fld-1',
          name: 'Klasörüm',
          appIds: ['app-1'],
          iconMode: 'icon',
          googleIcon: 'star',
          color: '#8b5cf6',
          iconColor: '#ffffff',
        },
      ],
      allowed
    );

    expect(sanitized).toHaveLength(1);
    expect(sanitized[0]).toMatchObject({
      iconMode: 'icon',
      googleIcon: 'star',
      color: '#8b5cf6',
      iconColor: '#ffffff',
    });

    const updated = updateDesktopFolderIconState(sanitized, 'fld-1', {
      iconMode: 'grid',
      color: '#10b981',
    });
    expect(updated[0].iconMode).toBe('grid');
    expect(updated[0].color).toBe('#10b981');
  });

  it('renders DesktopFolderTile in grid mode vs custom icon mode', () => {
    const gridFolder: DesktopFolder = {
      id: 'fld-grid',
      name: 'Dörtlü',
      appIds: ['app-1', 'app-2'],
      iconMode: 'grid',
    };

    const { rerender } = render(
      <ThemeProvider initialPreferences={{ mode: 'dark', seedPalette: 'ocean' }}>
        <DesktopFolderTile
          folder={gridFolder}
          folderApps={SAMPLE_APPS}
          slotIdx={0}
          isRenaming={false}
          isSelected={false}
          isDragged={false}
          isDropHighlight={false}
          iconBoxSize={60}
          barTextColor="#ffffff"
          effectiveIsLightBg={false}
          isDark={true}
          primaryColor="#3b82f6"
          iconBgStyle="vivid"
          iconBgColor="#3b82f6"
          iconGradColor1="#3b82f6"
          iconGradColor2="#1d4ed8"
          iconColor="#ffffff"
          onOpenFolder={vi.fn()}
          onCommitRename={vi.fn()}
          onContextMenu={vi.fn()}
          onDragStart={vi.fn()}
          onDragOver={vi.fn()}
          onDragLeave={vi.fn()}
          onDrop={vi.fn()}
          onDragEnd={vi.fn()}
        />
      </ThemeProvider>
    );

    expect(screen.getByText('Dörtlü')).toBeDefined();

    rerender(
      <ThemeProvider initialPreferences={{ mode: 'dark', seedPalette: 'ocean' }}>
        <DesktopFolderTile
          folder={{
            ...gridFolder,
            iconMode: 'icon',
            googleIcon: 'rocket_launch',
            iconColor: '#f59e0b',
          }}
          folderApps={SAMPLE_APPS}
          slotIdx={0}
          isRenaming={false}
          isSelected={false}
          isDragged={false}
          isDropHighlight={false}
          iconBoxSize={60}
          barTextColor="#ffffff"
          effectiveIsLightBg={false}
          isDark={true}
          primaryColor="#3b82f6"
          iconBgStyle="vivid"
          iconBgColor="#3b82f6"
          iconGradColor1="#3b82f6"
          iconGradColor2="#1d4ed8"
          iconColor="#ffffff"
          onOpenFolder={vi.fn()}
          onCommitRename={vi.fn()}
          onContextMenu={vi.fn()}
          onDragStart={vi.fn()}
          onDragOver={vi.fn()}
          onDragLeave={vi.fn()}
          onDrop={vi.fn()}
          onDragEnd={vi.fn()}
        />
      </ThemeProvider>
    );

    expect(screen.getByText('Dörtlü')).toBeDefined();
  });

  it('filters all icons in SheetGL DataGrid and saves selected icon and colors', () => {
    const onSave = vi.fn();
    const onClose = vi.fn();
    const folder: DesktopFolder = {
      id: 'fld-1',
      name: 'Projeler',
      appIds: ['app-1', 'app-2'],
      color: '#3b82f6',
    };

    render(
      <ThemeProvider initialPreferences={{ mode: 'dark', seedPalette: 'ocean' }}>
        <FolderIconPickerModal
          folder={folder}
          folderApps={SAMPLE_APPS}
          isDark={true}
          primaryColor="#3b82f6"
          iconBgStyle="vivid"
          iconBgColor="#3b82f6"
          iconGradColor1="#3b82f6"
          iconGradColor2="#1d4ed8"
          iconColor="#ffffff"
          onSave={onSave}
          onClose={onClose}
        />
      </ThemeProvider>
    );

    const grid = screen.getByTestId('mock-sheetgl-icons');
    expect(Number(grid.getAttribute('data-rows'))).toBe(ALL_ICON_NAMES.length);

    const searchInput = screen.getByLabelText('İkon ara');
    fireEvent.change(searchInput, { target: { value: 'kol saati' } });
    expect(screen.getByRole('button', { name: 'watch' })).toBeDefined();

    fireEvent.change(searchInput, { target: { value: 'rocket' } });
    expect(Number(grid.getAttribute('data-rows'))).toBeGreaterThan(0);
    expect(Number(grid.getAttribute('data-rows'))).toBeLessThan(ALL_ICON_NAMES.length);

    const rocketBtn = screen.getByRole('button', { name: 'rocket_launch' });
    fireEvent.click(rocketBtn);

    fireEvent.click(screen.getByRole('button', { name: /Kaydet/i }));
    expect(onSave).toHaveBeenCalledWith('fld-1', {
      iconMode: 'icon',
      googleIcon: 'rocket_launch',
      color: '#3b82f6',
      iconColor: '#ffffff',
    });
    expect(onClose).toHaveBeenCalled();
  });
});
