import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button, Slider, Switch } from '../../../components/primitives';
import type { WindowMinimizeAnimation } from '../types';
import type { UIDensity } from '../../../core/contracts/ThemeContract';
import { generateThemeCssExport } from '../../../core/services/ThemeEngineService';
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard';
import {
  StudioChoicePill,
  StudioFieldLabel,
  type OSThemeStudioProps,
} from './themeStudioTypes';

export function TypographyTab({ theme }: Pick<OSThemeStudioProps, 'theme'>) {
  const { preferences } = theme;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <StudioFieldLabel>Yazı Tipi Ailesi</StudioFieldLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: 10 }}>
          {theme.availableFontPresets.map((preset) => {
            const active = preferences.fontFamilyPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => theme.setFontFamilyPreset(preset.id)}
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: active
                    ? '2px solid var(--uxu-primary)'
                    : '1px solid var(--uxu-border-subtle)',
                  background: active ? 'var(--uxu-primary-container)' : 'var(--uxu-bg-elevated)',
                  color: 'var(--uxu-text-primary)',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, fontFamily: preset.sansStack }}>
                  {preset.name}
                </div>
                <div style={{ fontSize: 11, color: 'var(--uxu-text-muted)', marginTop: 3 }}>
                  {preset.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <StudioFieldLabel>Arayüz Yoğunluğu</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(
            [
              { id: 'compact', label: 'Kompakt' },
              { id: 'comfortable', label: 'Dengeli (Önerilen)' },
              { id: 'spacious', label: 'Ferah' },
            ] as Array<{ id: UIDensity; label: string }>
          ).map((d) => (
            <StudioChoicePill
              key={d.id}
              active={preferences.density === d.id}
              onClick={() => theme.setDensity(d.id)}
            >
              {d.label}
            </StudioChoicePill>
          ))}
        </div>
      </div>
    </div>
  );
}

const MINIMIZE_ANIMATION_OPTIONS: Array<{ id: WindowMinimizeAnimation; label: string }> = [
  { id: 'genie', label: 'Genie (Dock’a Süzül)' },
  { id: 'scale', label: 'Ölçekli (Scale)' },
  { id: 'slide', label: 'Aşağı Kay (Slide)' },
  { id: 'suck', label: 'Vakum (Suck)' },
  { id: 'none', label: 'Animasyon Yok' },
];

export function PerformanceResetTab({
  theme,
  qualityMode,
  setQualityMode,
  windowAnimation,
  setWindowAnimation,
  windowMinimizeAnimation = 'scale',
  setWindowMinimizeAnimation,
  windowAnimationIntensity = 100,
  setWindowAnimationIntensity,
  onResetIcons,
  onResetWidgets,
}: Pick<
  OSThemeStudioProps,
  | 'theme'
  | 'qualityMode'
  | 'setQualityMode'
  | 'windowAnimation'
  | 'setWindowAnimation'
  | 'windowMinimizeAnimation'
  | 'setWindowMinimizeAnimation'
  | 'windowAnimationIntensity'
  | 'setWindowAnimationIntensity'
  | 'onResetIcons'
  | 'onResetWidgets'
>) {
  const [exportFormat, setExportFormat] = useState<'css' | 'json'>('css');
  const { copied, copy } = useCopyToClipboard();
  const exportCode =
    exportFormat === 'css'
      ? generateThemeCssExport(theme.preferences, theme.resolvedMode)
      : JSON.stringify(theme.preferences, null, 2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <StudioFieldLabel>Grafik ve Görsel Kalite Modu</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <StudioChoicePill
            active={qualityMode === 'quality'}
            onClick={() => setQualityMode('quality')}
          >
            Yüksek Kalite (Cam ve Işık Efektleri)
          </StudioChoicePill>
          <StudioChoicePill
            active={qualityMode === 'performance'}
            onClick={() => setQualityMode('performance')}
          >
            Performans Modu (Akıcı / Düşük Donanım)
          </StudioChoicePill>
        </div>
      </div>

      <div>
        <StudioFieldLabel>Simge Durumuna Küçültme Animasyonu (Esc / Küçült)</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {MINIMIZE_ANIMATION_OPTIONS.map((opt) => (
            <StudioChoicePill
              key={opt.id}
              active={windowMinimizeAnimation === opt.id}
              data-testid={`window-minimize-anim-${opt.id}`}
              onClick={() => setWindowMinimizeAnimation?.(opt.id)}
            >
              {opt.label}
            </StudioChoicePill>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: 14,
          borderRadius: 12,
          background: 'var(--uxu-surface-tonal)',
          border: '1px solid var(--uxu-border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <Switch
          value={windowAnimation}
          onChange={setWindowAnimation}
          label="Pencere Açılış / Küçültme Animasyonları"
          size="sm"
        />

        {setWindowAnimationIntensity && (
          <div>
            <StudioFieldLabel>Animasyon Yoğunluğu ({windowAnimationIntensity}%)</StudioFieldLabel>
            <Slider
              min={0}
              max={150}
              step={10}
              value={windowAnimationIntensity}
              onChange={(val) => setWindowAnimationIntensity(val)}
            />
          </div>
        )}

        <Switch
          value={theme.preferences.reducedMotion}
          onChange={theme.setReducedMotion}
          label="Hareketi Azalt (Erişilebilirlik)"
          size="sm"
        />
      </div>

      <div>
        <StudioFieldLabel>Tema Kodu Dışa Aktar</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <StudioChoicePill active={exportFormat === 'css'} onClick={() => setExportFormat('css')}>
            CSS Değişkenleri
          </StudioChoicePill>
          <StudioChoicePill active={exportFormat === 'json'} onClick={() => setExportFormat('json')}>
            JSON Yapılandırması
          </StudioChoicePill>
          <Button
            size="sm"
            variant={copied ? 'success' : 'tonal'}
            leadingIcon={copied ? <Check size={14} /> : <Copy size={14} />}
            onClick={() => copy(exportCode)}
          >
            {copied ? 'Panoya Kopyalandı' : 'Kopyala'}
          </Button>
        </div>
      </div>

      <div>
        <StudioFieldLabel>Fabrika Ayarlarına Sıfırlama</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button
            size="sm"
            variant="outlined"
            onClick={() => {
              theme.resetPreferences();
              onResetIcons?.();
              onResetWidgets?.();
            }}
          >
            Tüm Tema ve Masaüstü Ayarlarını Sıfırla
          </Button>
        </div>
      </div>
    </div>
  );
}
