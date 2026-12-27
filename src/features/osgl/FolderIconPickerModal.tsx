import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, FolderOpen, LayoutGrid, Search, Sparkles, X } from 'lucide-react';
import { SheetGL, type ColumnDef } from 'sheetgl';
import { GoogleIcon } from '../../components/primitives';
import { useTheme } from '../../providers/ThemeProvider';
import { buildInheritedSheetGLTheme } from '../../core/services/ThemeEngineService';
import { FOLDER_COLOR_PRESETS, type DesktopFolderIconPatch } from './desktopFoldersAndDock';
import { ICON_CATALOG_ROWS, type IconCatalogRow } from './iconCatalog';
import { normalizeSearchText } from './iconLocalization';
import { ensureSheetGLIconColumnRegistered } from './sheetglIconColumn';
import { useBackStackEntry } from '../../hooks/useBackStackEntry';
import {
  resolveIconSurface,
  type DesktopFolder,
  type IconBgStyle,
  type OSWorkspaceApp,
} from './types';

const ICON_COLOR_PRESETS = [
  '#ffffff',
  '#0f172a',
  '#f8fafc',
  '#3b82f6',
  '#8b5cf6',
  '#10b981',
  '#f59e0b',
  '#ec4899',
  '#ef4444',
];

const ICON_GRID_COLUMNS: ColumnDef[] = [
  {
    id: 'icon',
    title: 'İkon',
    type: 'icon' as ColumnDef['type'],
    width: 72,
    align: 'center',
    readonly: true,
  },
  {
    id: 'name',
    title: 'İkon Adı',
    type: 'text',
    width: 190,
    readonly: true,
  },
  {
    id: 'termsTr',
    title: 'Anahtar Kelimeler (TR)',
    type: 'multiselect',
    width: 240,
    readonly: true,
  },
];

export function FolderIconPickerModal({
  folder,
  folderApps,
  isDark,
  primaryColor,
  iconBgStyle,
  iconBgColor,
  iconGradColor1,
  iconGradColor2,
  iconColor: defaultIconColor,
  onSave,
  onClose,
}: {
  folder: DesktopFolder | null;
  folderApps: OSWorkspaceApp[];
  isDark: boolean;
  primaryColor: string;
  iconBgStyle: IconBgStyle;
  iconBgColor: string;
  iconGradColor1: string;
  iconGradColor2: string;
  iconColor: string;
  onSave: (folderId: string, patch: DesktopFolderIconPatch) => void;
  onClose: () => void;
}) {
  ensureSheetGLIconColumnRegistered();

  const { preferences, resolvedMode } = useTheme();
  const sheetTheme = useMemo(
    () => buildInheritedSheetGLTheme(preferences, resolvedMode),
    [preferences, resolvedMode]
  );

  const [iconMode, setIconMode] = useState<'grid' | 'icon'>('grid');
  const [selectedIcon, setSelectedIcon] = useState<string>('folder');
  const [folderColor, setFolderColor] = useState<string>(primaryColor);
  const [glyphColor, setGlyphColor] = useState<string>('#ffffff');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!folder) return;
    setIconMode(folder.iconMode === 'icon' && folder.googleIcon ? 'icon' : 'grid');
    setSelectedIcon(folder.googleIcon || 'folder');
    setFolderColor(folder.color || primaryColor);
    setGlyphColor(folder.iconColor || '#ffffff');
    setSearchQuery('');
  }, [folder, primaryColor]);

  const filteredRows = useMemo<IconCatalogRow[]>(() => {
    const q = normalizeSearchText(searchQuery);
    if (!q) return ICON_CATALOG_ROWS;
    return ICON_CATALOG_ROWS.filter((row) => row.searchIndex.includes(q));
  }, [searchQuery]);

  useBackStackEntry({
    id: folder ? `osgl-folder-icon-picker-${folder.id}` : 'osgl-folder-icon-picker-closed',
    active: Boolean(folder),
    onBack: onClose,
  });

  if (!folder) return null;

  const previewSurf = resolveIconSurface(
    {
      gradient:
        folder.gradient ||
        `linear-gradient(135deg, ${folderColor}, color-mix(in srgb, ${folderColor} 65%, #0f172a))`,
    } as OSWorkspaceApp,
    iconBgStyle,
    folderColor,
    isDark,
    defaultIconColor,
    iconBgColor,
    iconGradColor1,
    iconGradColor2
  );

  const previewApps = folderApps.slice(0, 4);

  const handleSave = () => {
    onSave(folder.id, {
      iconMode,
      googleIcon: selectedIcon,
      color: folderColor,
      iconColor: glyphColor,
    });
    onClose();
  };

  const handleResetToGrid = () => {
    onSave(folder.id, {
      iconMode: 'grid',
      color: folderColor,
    });
    onClose();
  };

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="İkon Seçimi"
      data-macos-context="true"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2400,
        background: 'rgba(2, 6, 23, 0.52)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(640px, 96vw)',
          maxHeight: 'min(720px, 90vh)',
          borderRadius: 20,
          background: isDark ? 'rgba(15, 23, 42, 0.94)' : 'rgba(255, 255, 255, 0.96)',
          color: isDark ? '#f8fafc' : '#0f172a',
          border: `1px solid color-mix(in srgb, ${folderColor} 35%, rgba(255,255,255,0.22))`,
          boxShadow: '0 28px 70px rgba(0, 0, 0, 0.45)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            borderBottom: isDark
              ? '1px solid rgba(255,255,255,0.10)'
              : '1px solid rgba(15,23,42,0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={16} style={{ color: folderColor }} />
            <span style={{ fontSize: 14.5, fontWeight: 800 }}>
              İkon Seçimi — {folder.name}
            </span>
          </div>
          <button
            type="button"
            aria-label="Kapat"
            onClick={onClose}
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: 'none',
              cursor: 'pointer',
              background: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.07)',
              color: 'inherit',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={14} />
          </button>
        </div>

        {/* Preview + Mode + Colors */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            padding: '14px 16px',
            borderBottom: isDark
              ? '1px solid rgba(255,255,255,0.08)'
              : '1px solid rgba(15,23,42,0.08)',
            background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.02)',
            alignItems: 'center',
          }}
        >
          {/* Live Preview */}
          <div
            data-testid="folder-icon-preview"
            style={{
              width: 68,
              height: 68,
              borderRadius: 18,
              background:
                iconMode === 'icon'
                  ? previewSurf.background
                  : isDark
                    ? `linear-gradient(145deg, color-mix(in srgb, ${folderColor} 28%, rgba(30,41,59,0.78)), rgba(15,23,42,0.72))`
                    : `linear-gradient(145deg, color-mix(in srgb, ${folderColor} 22%, rgba(255,255,255,0.82)), rgba(255,255,255,0.62))`,
              border:
                iconMode === 'icon' && previewSurf.border
                  ? previewSurf.border
                  : isDark
                    ? '1px solid rgba(255,255,255,0.22)'
                    : '1px solid rgba(255,255,255,0.6)',
              boxShadow: '0 10px 24px rgba(0,0,0,0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: iconMode === 'icon' ? 0 : 6,
              flexShrink: 0,
            }}
          >
            {iconMode === 'icon' ? (
              <span style={{ color: glyphColor, display: 'inline-flex' }}>
                <GoogleIcon name={selectedIcon} size={38} />
              </span>
            ) : previewApps.length === 0 ? (
              <FolderOpen size={30} style={{ color: folderColor }} />
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gridTemplateRows: '1fr 1fr',
                  gap: 4,
                  width: '100%',
                  height: '100%',
                  placeItems: 'center',
                }}
              >
                {previewApps.map((app) => {
                  const surf = resolveIconSurface(
                    app,
                    iconBgStyle,
                    primaryColor,
                    isDark,
                    defaultIconColor,
                    iconBgColor,
                    iconGradColor1,
                    iconGradColor2
                  );
                  return (
                    <span
                      key={app.id}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 7,
                        background: surf.background,
                        color: surf.color,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <GoogleIcon name={app.googleIcon} size={14} />
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mode + Colors */}
          <div style={{ flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                onClick={() => setIconMode('grid')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 700,
                  background:
                    iconMode === 'grid'
                      ? folderColor
                      : isDark
                        ? 'rgba(255,255,255,0.10)'
                        : 'rgba(15,23,42,0.07)',
                  color: iconMode === 'grid' ? '#ffffff' : 'inherit',
                }}
              >
                <LayoutGrid size={13} /> 4&apos;lü Görünüm
              </button>
              <button
                type="button"
                onClick={() => setIconMode('icon')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 700,
                  background:
                    iconMode === 'icon'
                      ? folderColor
                      : isDark
                        ? 'rgba(255,255,255,0.10)'
                        : 'rgba(15,23,42,0.07)',
                  color: iconMode === 'icon' ? '#ffffff' : 'inherit',
                }}
              >
                <Sparkles size={13} /> Özel İkon
              </button>
            </div>

            {/* Folder Color */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.78, minWidth: 82 }}>
                Klasör Rengi:
              </span>
              {FOLDER_COLOR_PRESETS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Klasör rengi ${hex}`}
                  onClick={() => setFolderColor(hex)}
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    background: hex,
                    cursor: 'pointer',
                    border: folderColor === hex ? '2px solid #ffffff' : '1px solid rgba(0,0,0,0.2)',
                    boxShadow: folderColor === hex ? `0 0 0 2px ${hex}` : 'none',
                  }}
                />
              ))}
              <input
                type="color"
                aria-label="Özel klasör rengi"
                value={folderColor}
                onChange={(e) => setFolderColor(e.target.value)}
                style={{
                  width: 22,
                  height: 22,
                  border: 'none',
                  padding: 0,
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              />
            </div>

            {/* Icon Color */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.78, minWidth: 82 }}>
                İkon Rengi:
              </span>
              {ICON_COLOR_PRESETS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`İkon rengi ${hex}`}
                  onClick={() => setGlyphColor(hex)}
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    background: hex,
                    cursor: 'pointer',
                    border: glyphColor === hex ? '2px solid #3b82f6' : '1px solid rgba(148,163,184,0.45)',
                    boxShadow: glyphColor === hex ? '0 0 0 1.5px #ffffff' : 'none',
                  }}
                />
              ))}
              <input
                type="color"
                aria-label="Özel ikon rengi"
                value={glyphColor}
                onChange={(e) => setGlyphColor(e.target.value)}
                style={{
                  width: 22,
                  height: 22,
                  border: 'none',
                  padding: 0,
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              />
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 16px',
            borderBottom: isDark
              ? '1px solid rgba(255,255,255,0.08)'
              : '1px solid rgba(15,23,42,0.08)',
          }}
        >
          <Search size={14} style={{ opacity: 0.65 }} />
          <input
            type="text"
            aria-label="İkon ara"
            placeholder="İkon veya anahtar kelime ara (örn: saat, kol saati, watch, klasör)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'inherit',
              fontSize: 13,
            }}
          />
          <span style={{ fontSize: 11.5, opacity: 0.65, fontWeight: 600 }}>
            {filteredRows.length} ikon
          </span>
        </div>

        {/* SheetGL DataGrid */}
        <div style={{ height: 320, width: '100%', padding: '0 12px', flexShrink: 0 }}>
          <SheetGL
            dataSource={filteredRows}
            columns={ICON_GRID_COLUMNS}
            theme={sheetTheme}
            keyField="id"
            rowHeight={42}
            headerHeight={34}
            toolbar={false}
            summaryRow={false}
            showFormulaBar={false}
            selectionMode="single"
            selectedRowKeys={[selectedIcon]}
            onSelectionChanged={(keys) => {
              const first = keys[0];
              if (typeof first === 'string' && first) {
                setSelectedIcon(first);
                setIconMode('icon');
              }
            }}
            onCellClick={({ row }) => {
              if (row?.name) {
                setSelectedIcon(String(row.name));
                setIconMode('icon');
              }
            }}
            onRowDoubleClick={(row) => {
              if (row?.name) {
                onSave(folder.id, {
                  iconMode: 'icon',
                  googleIcon: String(row.name),
                  color: folderColor,
                  iconColor: glyphColor,
                });
                onClose();
              }
            }}
          />
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            padding: '12px 16px',
            borderTop: isDark
              ? '1px solid rgba(255,255,255,0.10)'
              : '1px solid rgba(15,23,42,0.08)',
          }}
        >
          <button
            type="button"
            onClick={handleResetToGrid}
            style={{
              padding: '7px 12px',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 700,
              background: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.07)',
              color: 'inherit',
            }}
          >
            4&apos;lü Görünüme Dön
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '7px 14px',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 700,
                background: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.07)',
                color: 'inherit',
              }}
            >
              İptal
            </button>
            <button
              type="button"
              onClick={handleSave}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 16px',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 700,
                background: folderColor,
                color: '#ffffff',
              }}
            >
              <Check size={14} /> Kaydet
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
}
