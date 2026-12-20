import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Badge, Button, GoogleIcon, Input } from '../../../components/primitives';
import type { ThemeMode } from '../../../core/contracts/ThemeContract';
import { WorkspaceShellGallery } from '../../theme-studio/WorkspaceShellGallery';
import { OS_WALLPAPERS, type OSWallpaperId } from '../osglEngine';
import type { BgMode } from '../types';
import { UXIGL_WALLPAPERS } from '../../demos/osgl/useDesktopPersistence';
import {
  StudioChoicePill,
  StudioFieldLabel,
  type OSThemeStudioProps,
} from './themeStudioTypes';

export function AppearanceTab({
  theme,
}: Pick<OSThemeStudioProps, 'theme' | 'onOpenFullThemeStudio'>) {
  const { preferences } = theme;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <WorkspaceShellGallery
          value={preferences.workspaceShell}
          onChange={theme.setWorkspaceShell}
          defaultRoleShell="osgl"
          compact
          hideHeader
        />
      </div>

      <div>
        <StudioFieldLabel>Renk Modu</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(
            [
              { id: 'light', label: 'Aydınlık' },
              { id: 'dark', label: 'Karanlık' },
              { id: 'system', label: 'Sistem' },
            ] as Array<{ id: ThemeMode; label: string }>
          ).map((m) => (
            <StudioChoicePill
              key={m.id}
              active={preferences.mode === m.id}
              onClick={() => theme.setMode(m.id)}
            >
              {m.label}
            </StudioChoicePill>
          ))}
        </div>
      </div>

      <div>
        <StudioFieldLabel>Ekran Ölçeği</StudioFieldLabel>
        <p
          style={{
            margin: '0 0 10px 0',
            fontSize: 12,
            color: 'var(--uxu-text-secondary)',
            lineHeight: 1.45,
          }}
        >
          Pencere başlıkları dahil tüm arayüzü bulanıklaşmadan Windows ölçeği gibi büyütür veya küçültür.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
            gap: 10,
          }}
        >
          {[
            { value: 100, label: '%100', badge: 'Önerilen', previewScale: 0.82 },
            { value: 110, label: '%110', previewScale: 0.92 },
            { value: 125, label: '%125', previewScale: 1.04 },
            { value: 135, label: '%135', previewScale: 1.14 },
            { value: 150, label: '%150', previewScale: 1.26 },
          ].map((preset) => {
            const active = (preferences.displayScale ?? 100) === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                aria-pressed={active}
                onClick={() => theme.setDisplayScale?.(preset.value)}
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  padding: 10,
                  borderRadius: 12,
                  border: active
                    ? '2px solid var(--uxu-primary)'
                    : '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.25))',
                  background: active
                    ? 'color-mix(in srgb, var(--uxu-primary) 10%, var(--uxu-bg-elevated, var(--surface)))'
                    : 'var(--uxu-surface-tonal, rgba(148,163,184,0.06))',
                  color: 'var(--uxu-text-primary, var(--text))',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'border-color 0.14s ease, box-shadow 0.14s ease',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    height: 54,
                    borderRadius: 8,
                    border: '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.22))',
                    background: 'var(--uxu-bg-elevated, var(--surface))',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    overflow: 'hidden',
                    padding: 6,
                  }}
                >
                  <div
                    style={{
                      transform: `scale(${preset.previewScale})`,
                      transformOrigin: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 800,
                        lineHeight: 1,
                        color: active ? 'var(--uxu-primary)' : 'var(--uxu-text-primary)',
                      }}
                    >
                      Aa
                    </span>
                    <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                      <span
                        style={{
                          width: 18,
                          height: 4,
                          borderRadius: 999,
                          background: active
                            ? 'var(--uxu-primary)'
                            : 'var(--uxu-text-secondary, rgba(148,163,184,0.5))',
                          opacity: active ? 0.85 : 0.45,
                        }}
                      />
                      <span
                        style={{
                          width: 8,
                          height: 4,
                          borderRadius: 999,
                          background: 'var(--uxu-text-secondary, rgba(148,163,184,0.5))',
                          opacity: 0.3,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 4,
                    minWidth: 0,
                  }}
                >
                  <strong style={{ fontSize: 12, fontWeight: 800 }}>{preset.label}</strong>
                  {preset.badge && (
                    <Badge size="xs" variant="tonal" tone={active ? 'primary' : 'neutral'}>
                      {preset.badge}
                    </Badge>
                  )}
                </div>

                {active && (
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      width: 18,
                      height: 18,
                      borderRadius: 999,
                      background: 'var(--uxu-primary)',
                      color: 'var(--uxu-on-primary)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                    }}
                  >
                    <GoogleIcon name="check" size={12} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <StudioFieldLabel>Vurgu Renk Paleti</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {theme.availablePalettes.map((pal) => {
            const active =
              !preferences.customPrimaryHex && preferences.seedPalette === pal.id;
            return (
              <button
                key={pal.id}
                type="button"
                onClick={() => theme.setSeedPalette(pal.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '6px 11px',
                  borderRadius: 10,
                  border: active
                    ? '2px solid var(--uxu-primary)'
                    : '1px solid var(--uxu-border-subtle)',
                  background: 'var(--uxu-bg-elevated)',
                  color: 'var(--uxu-text-primary)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: pal.light.primary,
                  }}
                />
                <span>{pal.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function WallpaperTab({
  theme,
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
  loginBgUrl,
  wallpaperGallery,
  wallpaperGalleryTitle,
}: Pick<
  OSThemeStudioProps,
  | 'theme'
  | 'wallpaper'
  | 'setWallpaper'
  | 'bgMode'
  | 'setBgMode'
  | 'solidBgColor'
  | 'setSolidBgColor'
  | 'bgGradColor1'
  | 'setBgGradColor1'
  | 'bgGradColor2'
  | 'setBgGradColor2'
  | 'customBgUrl'
  | 'setCustomBgUrl'
  | 'uploadedBgDataUrl'
  | 'setUploadedBgDataUrl'
  | 'loginBgUrl'
  | 'wallpaperGallery'
  | 'wallpaperGalleryTitle'
>) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const galleryItems = wallpaperGallery ?? [];
  const hasGallery = galleryItems.length > 0;
  const normalizedLoginBg = (loginBgUrl || '').trim();
  const isLoginBgActive =
    Boolean(normalizedLoginBg) &&
    bgMode === 'image' &&
    !uploadedBgDataUrl &&
    customBgUrl.trim() === normalizedLoginBg;
  const activeGalleryItem =
    hasGallery && bgMode === 'image' && !uploadedBgDataUrl
      ? galleryItems.find((item) => item.url.trim() === customBgUrl.trim())
      : undefined;
  const [galleryTabActive, setGalleryTabActive] = useState<boolean>(() => Boolean(activeGalleryItem));
  const activeImageSrc = uploadedBgDataUrl || customBgUrl.trim();

  useEffect(() => {
    if (bgMode !== 'image') {
      setGalleryTabActive(false);
    } else if (activeGalleryItem) {
      setGalleryTabActive(true);
    }
  }, [bgMode, activeGalleryItem]);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedBgDataUrl(reader.result);
        setBgMode('image');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <StudioFieldLabel>Arka Plan Türü</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {hasGallery && (
            <StudioChoicePill
              active={galleryTabActive}
              onClick={() => {
                setGalleryTabActive(true);
                if (!activeGalleryItem && galleryItems[0]) {
                  setUploadedBgDataUrl('');
                  setCustomBgUrl(galleryItems[0].url);
                  setBgMode('image');
                } else {
                  setBgMode('image');
                }
              }}
            >
              {wallpaperGalleryTitle || 'Galeri'}
            </StudioChoicePill>
          )}
          {(
            [
              { id: 'uxigl', label: 'uxiGL' },
              { id: 'aurora', label: 'Aurora (WebGL)' },
              { id: 'gradient', label: 'Gradyan' },
              { id: 'solid', label: 'Düz Renk' },
              { id: 'image', label: 'Özel Görsel' },
            ] as Array<{ id: BgMode; label: string }>
          ).map((m) => (
            <StudioChoicePill
              key={m.id}
              active={bgMode === m.id && !(m.id === 'image' && galleryTabActive)}
              onClick={() => {
                setGalleryTabActive(false);
                setBgMode(m.id);
              }}
            >
              {m.label}
            </StudioChoicePill>
          ))}
        </div>
      </div>

      {normalizedLoginBg && (
        <div>
          <StudioFieldLabel>Giriş Ekranı Arka Planı</StudioFieldLabel>
          <button
            type="button"
            onClick={() => {
              setUploadedBgDataUrl('');
              setCustomBgUrl(normalizedLoginBg);
              setBgMode('image');
            }}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: 8,
              borderRadius: 12,
              border: isLoginBgActive
                ? '2px solid var(--uxu-primary)'
                : '1px solid var(--uxu-border-subtle)',
              background: 'var(--uxu-bg-elevated)',
              color: 'var(--uxu-text-primary)',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                width: 72,
                height: 42,
                borderRadius: 8,
                flexShrink: 0,
                background: `url("${normalizedLoginBg}") center / cover no-repeat`,
                border: '1px solid var(--uxu-border-subtle)',
              }}
            />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 700 }}>Login Background</div>
              <div style={{ fontSize: 11, color: 'var(--uxu-text-muted)' }}>
                {isLoginBgActive ? 'Aktif masaüstü arka planı' : 'Giriş arka planını kullan'}
              </div>
            </div>
          </button>
        </div>
      )}

      {bgMode === 'uxigl' && (
        <div>
          <StudioFieldLabel>uxiGL Duvar Kağıtları (2 Koyu · 2 Aydınlık)</StudioFieldLabel>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            {UXIGL_WALLPAPERS.map((item, idx) => {
              const trimmedUrl = customBgUrl.trim();
              const active =
                trimmedUrl === item.image ||
                trimmedUrl === item.fallbackImage ||
                (!UXIGL_WALLPAPERS.some((w) => w.image === trimmedUrl || w.fallbackImage === trimmedUrl) && idx === 0);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setUploadedBgDataUrl('');
                    setCustomBgUrl(item.image);
                    theme.setMode(item.isLight ? 'light' : 'dark');
                  }}
                  style={{
                    padding: 8,
                    borderRadius: 14,
                    border: active
                      ? '2px solid var(--uxu-primary)'
                      : '1px solid var(--uxu-border-subtle)',
                    background: 'var(--uxu-bg-elevated)',
                    color: 'var(--uxu-text-primary)',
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
                      height: 82,
                      borderRadius: 10,
                      overflow: 'hidden',
                      backgroundColor: item.isLight ? '#f1f5f9' : '#0f172a',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.dataset.fallbackApplied) return;
                        img.dataset.fallbackApplied = '1';
                        img.src = item.fallbackImage;
                      }}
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
                          background: 'var(--uxu-primary)',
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
                    <div
                      style={{
                        fontSize: 10.5,
                        color: 'var(--uxu-text-muted)',
                        lineHeight: 1.3,
                        marginTop: 2,
                      }}
                    >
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(124px, 1fr))', gap: 10 }}>
          {(Object.keys(OS_WALLPAPERS) as OSWallpaperId[]).map((key) => {
            const item = OS_WALLPAPERS[key];
            const active = wallpaper === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setWallpaper(key)}
                style={{
                  padding: 7,
                  borderRadius: 12,
                  border: active
                    ? '2px solid var(--uxu-primary)'
                    : '1px solid var(--uxu-border-subtle)',
                  background: 'var(--uxu-bg-elevated)',
                  color: 'var(--uxu-text-primary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    height: 38,
                    borderRadius: 8,
                    background: item.preview,
                    marginBottom: 6,
                  }}
                />
                <div style={{ fontSize: 11.5, fontWeight: 700 }}>{item.name}</div>
              </button>
            );
          })}
        </div>
      )}

      {bgMode === 'gradient' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
            <span>Başlangıç Rengi</span>
            <input
              type="color"
              value={bgGradColor1}
              onChange={(e) => setBgGradColor1(e.target.value)}
            />
          </label>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
            <span>Bitiş Rengi</span>
            <input
              type="color"
              value={bgGradColor2}
              onChange={(e) => setBgGradColor2(e.target.value)}
            />
          </label>
        </div>
      )}

      {bgMode === 'solid' && (
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 12.5 }}>
          <span>Düz Arka Plan Rengi</span>
          <input
            type="color"
            aria-label="Düz Arka Plan Rengi"
            value={solidBgColor}
            onChange={(e) => setSolidBgColor(e.target.value)}
          />
        </label>
      )}

      {bgMode === 'image' && galleryTabActive && hasGallery && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(176px, 1fr))',
            gap: 12,
          }}
        >
          {galleryItems.map((item) => {
            const active =
              !uploadedBgDataUrl && customBgUrl.trim() === item.url.trim();
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setUploadedBgDataUrl('');
                  setCustomBgUrl(item.url);
                  setBgMode('image');
                }}
                style={{
                  padding: 7,
                  borderRadius: 13,
                  border: active
                    ? '2px solid var(--uxu-primary)'
                    : '1px solid var(--uxu-border-subtle)',
                  background: 'var(--uxu-bg-elevated)',
                  color: 'var(--uxu-text-primary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  boxShadow: active
                    ? '0 6px 18px rgba(0, 0, 0, 0.12)'
                    : 'none',
                  transition: 'border-color 150ms ease, transform 150ms ease',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 9',
                    borderRadius: 9,
                    overflow: 'hidden',
                    background: `url("${item.url}") center / cover no-repeat`,
                    border: '1px solid var(--uxu-border-subtle)',
                  }}
                >
                  {item.badge && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 6,
                        left: 6,
                        padding: '2px 7px',
                        borderRadius: 999,
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.02em',
                        background: item.isLight
                          ? 'rgba(255, 255, 255, 0.86)'
                          : 'rgba(15, 23, 42, 0.72)',
                        color: item.isLight ? '#0f172a' : '#f8fafc',
                        backdropFilter: 'blur(6px)',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                  {active && (
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: 6,
                        right: 6,
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: 'var(--uxu-primary)',
                        color: 'var(--uxu-on-primary, #ffffff)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <GoogleIcon name="check" size={13} />
                    </span>
                  )}
                </div>
                <div style={{ padding: '0 2px' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.25 }}>
                    {item.name}
                  </div>
                  {item.description && (
                    <div
                      style={{
                        fontSize: 10.5,
                        color: 'var(--uxu-text-muted)',
                        lineHeight: 1.35,
                        marginTop: 2,
                      }}
                    >
                      {item.description}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {bgMode === 'image' && !galleryTabActive && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleImageUpload}
            />
            <Button
              size="sm"
              variant="tonal"
              leadingIcon={<GoogleIcon name="upload" size={15} />}
              onClick={() => fileInputRef.current?.click()}
            >
              Bilgisayardan Görsel Yükle
            </Button>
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

          <Input
            placeholder="https://... görsel adresi"
            value={customBgUrl}
            onChange={(val) => {
              if (uploadedBgDataUrl) setUploadedBgDataUrl('');
              setCustomBgUrl(val);
            }}
          />

          {activeImageSrc && (
            <div
              style={{
                height: 96,
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid var(--uxu-border-subtle)',
                background: `url("${activeImageSrc}") center / cover no-repeat`,
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
