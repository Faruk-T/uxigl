import React from 'react';
import { Button, Input } from '../../../components/primitives';
import { OS_WALLPAPERS, type OSWallpaperId } from '../OSGLEngine';
import { UXIGL_WALLPAPERS } from './useDesktopPersistence';
import type { BgMode } from './types';

export function BackgroundSettingsSection({
  wallpaper,
  setWallpaper,
  bgMode,
  setBgMode,
  solidBgColor,
  setSolidBgColor,
  bgGradColor1,
  setBgGradColor1,
  bgGradColor2,
  setBgGradColor2,
  customBgUrl,
  setCustomBgUrl,
  uploadedBgDataUrl,
  setUploadedBgDataUrl,
}: {
  wallpaper: OSWallpaperId;
  setWallpaper: (wp: OSWallpaperId) => void;
  bgMode: BgMode;
  setBgMode: (m: BgMode) => void;
  solidBgColor: string;
  setSolidBgColor: (c: string) => void;
  bgGradColor1: string;
  setBgGradColor1: (c: string) => void;
  bgGradColor2: string;
  setBgGradColor2: (c: string) => void;
  customBgUrl: string;
  setCustomBgUrl: (url: string) => void;
  uploadedBgDataUrl: string;
  setUploadedBgDataUrl: (url: string) => void;
}) {
  return (
    <>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>Arka Plan Türü</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(
            [
              { id: 'uxigl', label: 'uxiGL' },
              { id: 'aurora', label: 'Aurora (WebGL)' },
              { id: 'gradient', label: 'Gradyan' },
              { id: 'solid', label: 'Düz Renk' },
              { id: 'image', label: 'Görsel / Link' },
            ] as Array<{ id: BgMode; label: string }>
          ).map((m) => (
            <Button
              key={m.id}
              size="sm"
              variant={bgMode === m.id ? 'filled' : 'outlined'}
              onClick={() => setBgMode(m.id)}
            >
              {m.label}
            </Button>
          ))}
        </div>
      </div>

      {bgMode === 'uxigl' && (
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
            uxiGL Duvar Kağıtları (2 Koyu · 2 Aydınlık)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            {UXIGL_WALLPAPERS.map((item, idx) => {
              const active =
                customBgUrl.trim() === item.image ||
                (!UXIGL_WALLPAPERS.some((w) => w.image === customBgUrl.trim()) && idx === 0);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setCustomBgUrl(item.image);
                    setUploadedBgDataUrl('');
                  }}
                  style={{
                    padding: 8,
                    borderRadius: 14,
                    border: active ? '2px solid #7c3aed' : '1px solid rgba(148,163,184,0.28)',
                    background: active ? 'rgba(124,58,237,0.06)' : 'transparent',
                    color: 'inherit',
                    cursor: 'pointer',
                    textAlign: 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      height: 76,
                      borderRadius: 10,
                      overflow: 'hidden',
                      backgroundColor: item.isLight ? '#f1f5f9' : '#0f172a',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 6,
                        left: 6,
                        fontSize: 10,
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: 999,
                        background: item.isLight ? 'rgba(255,255,255,0.88)' : 'rgba(15,23,42,0.78)',
                        color: item.isLight ? '#0f172a' : '#f8fafc',
                        backdropFilter: 'blur(6px)',
                      }}
                    >
                      {item.isLight ? 'Aydınlık' : 'Koyu'}
                    </span>
                    {active && (
                      <span
                        style={{
                          position: 'absolute',
                          top: 6,
                          right: 6,
                          width: 18,
                          height: 18,
                          borderRadius: 999,
                          background: '#7c3aed',
                          color: '#ffffff',
                          fontSize: 11,
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        ✓
                      </span>
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.25 }}>{item.name}</div>
                    <div style={{ fontSize: 10.5, opacity: 0.72, lineHeight: 1.3, marginTop: 2 }}>
                      {item.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {bgMode === 'aurora' && (
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
            OS Duvar Kağıtları (6 Özel Üretim)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {(Object.keys(OS_WALLPAPERS) as OSWallpaperId[]).map((key) => {
              const item = OS_WALLPAPERS[key];
              const active = wallpaper === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setWallpaper(key)}
                  style={{
                    padding: 6,
                    borderRadius: 12,
                    border: active ? '2px solid #3b82f6' : '1px solid rgba(148,163,184,0.28)',
                    background: 'transparent',
                    color: 'inherit',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ height: 34, borderRadius: 8, background: item.preview, marginBottom: 5 }} />
                  <div style={{ fontSize: 11, fontWeight: 700 }}>{item.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {bgMode === 'gradient' && (
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
            Masaüstü Gradyan İki Renk Seçimi
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600 }}>
              <span>Renk 1</span>
              <input
                type="color"
                value={bgGradColor1}
                onChange={(e) => setBgGradColor1(e.target.value)}
                style={{ width: 34, height: 28, padding: 0, border: '1px solid rgba(148,163,184,0.35)', borderRadius: 8, background: 'transparent', cursor: 'pointer' }}
              />
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600 }}>
              <span>Renk 2</span>
              <input
                type="color"
                value={bgGradColor2}
                onChange={(e) => setBgGradColor2(e.target.value)}
                style={{ width: 34, height: 28, padding: 0, border: '1px solid rgba(148,163,184,0.35)', borderRadius: 8, background: 'transparent', cursor: 'pointer' }}
              />
            </label>
          </div>
        </div>
      )}

      {bgMode === 'solid' && (
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>Düz Arka Plan Rengi</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <input
              type="color"
              aria-label="Düz Arka Plan Rengi"
              value={solidBgColor}
              onChange={(e) => setSolidBgColor(e.target.value)}
              style={{ width: 36, height: 30, padding: 0, border: '1px solid rgba(148,163,184,0.35)', borderRadius: 8, background: 'transparent', cursor: 'pointer' }}
            />
            {['#0f172a', '#1e1b4b', '#064e3b', '#3f1d2b', '#e2e8f0', '#fef3c7'].map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setSolidBgColor(hex)}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  backgroundColor: hex,
                  border: solidBgColor === hex ? '2px solid #3b82f6' : '1px solid rgba(148,163,184,0.45)',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {bgMode === 'image' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700 }}>
            Görsel Linki veya Dosya Yükle (localStorage'da Saklanır)
          </div>
          <Input
            placeholder="https://... görsel URL yapıştırın"
            value={customBgUrl}
            onChange={(val) => setCustomBgUrl(val)}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 10,
                border: '1px solid rgba(148,163,184,0.35)',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <span>Bilgisayardan Görsel Yükle</span>
              <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    if (typeof reader.result === 'string') setUploadedBgDataUrl(reader.result);
                  };
                  reader.readAsDataURL(file);
                }}
              />
            </label>
            {(uploadedBgDataUrl || customBgUrl) && (
              <Button
                size="sm"
                variant="outlined"
                onClick={() => {
                  setUploadedBgDataUrl('');
                  setCustomBgUrl('');
                }}
              >
                Görseli Temizle
              </Button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

