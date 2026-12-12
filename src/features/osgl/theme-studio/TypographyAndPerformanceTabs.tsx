import { Button, Slider, Switch } from '../../../components/primitives';
import type { WindowMinimizeAnimation } from '../types';
import type { UIDensity } from '../../../core/contracts/ThemeContract';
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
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
        <StudioFieldLabel>Arayüz Boşluk Yoğunluğu (Apple HIG 8pt Grid)</StudioFieldLabel>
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
  onRequestFactoryReset,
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
> & {
  onRequestFactoryReset?: () => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <StudioFieldLabel>Grafik ve Cam Efekt Modu</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <StudioChoicePill
            active={qualityMode === 'quality'}
            onClick={() => setQualityMode('quality')}
          >
            Kalite Modu (WebGL Aurora + Liquid Glass)
          </StudioChoicePill>
          <StudioChoicePill
            active={qualityMode === 'performance'}
            onClick={() => setQualityMode('performance')}
          >
            Performans Modu (Düşük GPU Kullanımı)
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
              showValue={false}
              onChange={(val) => setWindowAnimationIntensity(val)}
            />
          </div>
        )}

        <Switch
          value={theme.preferences.reducedMotion}
          onChange={theme.setReducedMotion}
          label="Azaltılmış Hareket (Erişilebilirlik)"
          size="sm"
        />
      </div>

      <div>
        <StudioFieldLabel>Fabrika Ayarlarına Sıfırlama</StudioFieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button
            size="sm"
            variant="outlined"
            onClick={() => {
              if (onRequestFactoryReset) {
                onRequestFactoryReset();
              } else {
                theme.resetPreferences();
                onResetIcons?.();
                onResetWidgets?.();
              }
            }}
          >
            Tüm Tema ve Masaüstü Ayarlarını Sıfırla
          </Button>
        </div>
      </div>
    </div>
  );
}
