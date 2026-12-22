import React from 'react';
import { Cpu, Sparkles } from 'lucide-react';
import { SegmentedControl } from '../../components/composites';
import { Badge, Slider, Switch } from '../../components/primitives';
import type {
  ThemeContextContract,
  WebGLShaderPreset,
} from '../../core/contracts/ThemeContract';

export type PerformanceRenderMode = 'quality' | 'performance';

export function StudioPerformanceTab({ theme }: { theme: ThemeContextContract }) {
  const {
    preferences,
    setWebglEnabled,
    setWebglPreset,
    setWebglIntensity,
    setReducedMotion,
  } = theme;

  const isQualityMode = Boolean(preferences.webglEnabled && !preferences.reducedMotion);
  const renderMode: PerformanceRenderMode = isQualityMode ? 'quality' : 'performance';

  const handleModeChange = (next: PerformanceRenderMode) => {
    setWebglEnabled(next === 'quality');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="uxu-studio-section">
        <div className="uxu-studio-section__header">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {isQualityMode ? <Sparkles size={14} className="uxu-text-primary" /> : <Cpu size={14} className="uxu-text-primary" />}
            Grafik ve Cam Efekt Modu
          </span>
          <Badge tone={isQualityMode ? 'info' : 'neutral'} size="xs">
            {isQualityMode ? 'WebGL + Glass' : 'Düşük GPU'}
          </Badge>
        </div>

        <SegmentedControl<PerformanceRenderMode>
          value={renderMode}
          onChange={handleModeChange}
          fullWidth
          size="sm"
          options={[
            { value: 'quality', label: 'Kalite Modu' },
            { value: 'performance', label: 'Performans Modu' },
          ]}
        />

        <p style={{ margin: '8px 0 0', fontSize: 12, color: 'var(--uxu-text-secondary)', lineHeight: 1.5 }}>
          {isQualityMode
            ? 'WebGL Aurora arka plan ve Liquid Glass efektleri yalnızca Kalite Modunda etkindir.'
            : 'Liquid Glass efektleri kapatıldı; hafif gölgelendirme ile akıcı ve düşük GPU kullanımı sağlanır.'}
        </p>
      </div>

      {isQualityMode && (
        <div className="uxu-studio-section">
          <div className="uxu-studio-section__header">
            <span>WebGL Ambiyans Ön Ayarı</span>
          </div>
          <div className="uxu-stack-sm">
            <SegmentedControl<WebGLShaderPreset>
              value={preferences.webglPreset}
              onChange={setWebglPreset}
              fullWidth
              size="sm"
              options={[
                { value: 'aurora-borealis', label: 'Aurora' },
                { value: 'spatial-nebula', label: 'Nebula' },
                { value: 'material-lava', label: 'Küreler' },
              ]}
            />
            <Slider
              label="Ambiyans Yoğunluğu"
              value={preferences.webglIntensity}
              onChange={setWebglIntensity}
              min={10}
              max={80}
              step={5}
              valueSuffix="%"
            />
          </div>
        </div>
      )}

      <div className="uxu-studio-section">
        <Switch
          label="Hareketi Azalt (Reduced Motion)"
          description="Yay animasyonlarını sadeleştirir ve efektleri kapatır"
          value={preferences.reducedMotion}
          onChange={setReducedMotion}
          size="sm"
        />
      </div>
    </div>
  );
}
