import { Button, Slider, Switch } from '../../../components/primitives';
import type { WindowMinimizeAnimation } from '../types';
import type { UIDensity } from '../../../core/contracts/ThemeContract';
import {
  StudioChoicePill,
  StudioFieldLabel,
  type OSThemeStudioProps,
} from './themeStudioTypes';
import {
  MinimizeAnimationPreview,
  QualityModePreview,
  StudioPreviewCarousel,
  type StudioPreviewOption,
} from './StudioPreviewCarousel';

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
        <StudioFieldLabel>Arayüz Boşluk Yoğunluğu</StudioFieldLabel>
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

      <div>
        <Slider
          label="Genel Yazı Boyutu (Font Ölçeği)"
          value={preferences.fontScale ?? 100}
          onChange={theme.setFontScale}
          min={80}
          max={125}
          step={5}
          showTicks
          valueSuffix="%"
        />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
          {[85, 95, 100, 110, 120].map((pct) => (
            <Button
              key={pct}
              variant={(preferences.fontScale ?? 100) === pct ? 'filled' : 'outlined'}
              size="xs"
              onClick={() => theme.setFontScale(pct)}
            >
              %{pct}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

const QUALITY_MODE_OPTIONS: Array<StudioPreviewOption<'quality' | 'performance'>> = [
  {
    id: 'quality',
    title: 'Kalite Modu',
    badge: 'WebGL + Glass',
    description: 'WebGL Aurora arka plan ve Liquid Glass bulanıklık efektleri',
    preview: <QualityModePreview mode="quality" />,
  },
  {
    id: 'performance',
    title: 'Performans Modu',
    badge: 'Düşük GPU',
    description: 'Hafif gölgelendirme ile akıcı ve düşük GPU kullanımı',
    preview: <QualityModePreview mode="performance" />,
  },
];

const MINIMIZE_ANIMATION_OPTIONS: Array<StudioPreviewOption<WindowMinimizeAnimation>> = [
  {
    id: 'genie',
    title: 'Genie',
    badge: 'Dock’a Süzül',
    description: 'Pencere alt dock simgesine doğru kıvrılarak süzülür',
    preview: <MinimizeAnimationPreview variant="genie" />,
    testId: 'window-minimize-anim-genie',
  },
  {
    id: 'scale',
    title: 'Ölçekli',
    badge: 'Scale',
    description: 'Pencere merkeze doğru yumuşakça küçülerek kapanır',
    preview: <MinimizeAnimationPreview variant="scale" />,
    testId: 'window-minimize-anim-scale',
  },
  {
    id: 'slide',
    title: 'Aşağı Kay',
    badge: 'Slide',
    description: 'Pencere aşağı doğru kayarak simge durumuna geçer',
    preview: <MinimizeAnimationPreview variant="slide" />,
    testId: 'window-minimize-anim-slide',
  },
  {
    id: 'suck',
    title: 'Vakum',
    badge: 'Suck',
    description: 'Pencere köşeye doğru hızla çekilerek küçülür',
    preview: <MinimizeAnimationPreview variant="suck" />,
    testId: 'window-minimize-anim-suck',
  },
  {
    id: 'none',
    title: 'Animasyon Yok',
    badge: 'Anlık',
    description: 'Geçiş animasyonu olmadan anında simge durumuna geçer',
    preview: <MinimizeAnimationPreview variant="none" />,
    testId: 'window-minimize-anim-none',
  },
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
        <StudioPreviewCarousel
          options={QUALITY_MODE_OPTIONS}
          value={qualityMode}
          onChange={setQualityMode}
          cardWidth={245}
        />
      </div>

      <div>
        <StudioFieldLabel>Simge Durumuna Küçültme Animasyonu (Esc / Küçült)</StudioFieldLabel>
        <StudioPreviewCarousel
          options={MINIMIZE_ANIMATION_OPTIONS}
          value={windowMinimizeAnimation}
          onChange={(next) => setWindowMinimizeAnimation?.(next)}
          cardWidth={228}
        />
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
              style={{ width: '100%' }}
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
