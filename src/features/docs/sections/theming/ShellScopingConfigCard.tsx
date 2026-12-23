import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Card } from '../../../../components/composites';
import { DocsCodeBox } from '../../components/DocsCodeBox';

export interface ShellScopingConfigCardProps {
  isTR: boolean;
}

const SHELL_CONFIG_SNIPPET_TR = `// 1) uxigl.config.json (CLI install/add ile otomatik oluşur)
{
  "profile": "osgl",
  "availableShells": ["osgl", "flowgl"],
  "screens": ["flow-workspace"]
}

// 2) Uygulama kökünde config veya availableShells geçin
import uxiglConfig from './uxigl.config.json';
import { OSGLApp } from 'truncgil-uxigl/osgl';

export function App() {
  // Tema Ayarları -> Görünüm altında YALNIZCA bu 2 kabuk çıkar, 3.sü gizlenir
  return <OSGLApp config={uxiglConfig} apps={APPS} />;
}

// veya ThemeProvider ile doğrudan:
// <ThemeProvider config={uxiglConfig}>...</ThemeProvider>
// <ThemeProvider availableShells={['osgl', 'enterprisegl']}>...</ThemeProvider>`;

const SHELL_CONFIG_SNIPPET_EN = `// 1) uxigl.config.json (auto-maintained by CLI install/add)
{
  "profile": "osgl",
  "availableShells": ["osgl", "flowgl"],
  "screens": ["flow-workspace"]
}

// 2) Pass config or availableShells at your app root
import uxiglConfig from './uxigl.config.json';
import { OSGLApp } from 'truncgil-uxigl/osgl';

export function App() {
  // Theme Settings -> Appearance shows ONLY these 2 shells; a 3rd never appears
  return <OSGLApp config={uxiglConfig} apps={APPS} />;
}

// or directly on ThemeProvider:
// <ThemeProvider config={uxiglConfig}>...</ThemeProvider>
// <ThemeProvider availableShells={['osgl', 'enterprisegl']}>...</ThemeProvider>`;

export const ShellScopingConfigCard: React.FC<ShellScopingConfigCardProps> = ({
  isTR,
}) => (
  <Card
    id="doc-sec-shell-scoping"
    variant="glass"
    padding="md"
    eyebrow={
      isTR
        ? 'UYGULAMA İÇİ KABUK KISITLAMA • uxigl.config.json'
        : 'IN-APP SHELL SCOPING • uxigl.config.json'
    }
    title={
      isTR
        ? 'Tema Ayarlarında Yalnızca Projeye Eklenen Kabukları Gösterme'
        : 'Show Only Project-Enabled Shells in Theme Settings'
    }
    subtitle={
      isTR
        ? 'Canlı vitrinde tüm demolar listelenir; ancak kendi uygulamanızda 2 tema/kabuk ayarladıysanız Tema Ayarları → Görünüm ekranında 3.sü görünmez.'
        : 'Showcase sites can display the full catalog, while your app strictly displays only the shells configured in uxigl.config.json or availableShells.'
    }
    headerIcon={<ShieldCheck size={19} aria-hidden="true" />}
  >
    <div className="uxu-stack-md">
      <div className="uxu-props-table-scroll">
        <table className="uxu-props-table">
          <thead>
            <tr>
              <th>{isTR ? 'Öncelik' : 'Priority'}</th>
              <th>{isTR ? 'Kaynak' : 'Source'}</th>
              <th>{isTR ? 'Davranış' : 'Behavior'}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1</strong></td>
              <td><code className="uxu-prop-name">availableShells</code></td>
              <td>
                {isTR
                  ? 'ThemeProvider veya OSGLApp prop’u — en yüksek öncelik; yalnızca verilen ID’ler listelenir.'
                  : 'Explicit prop on ThemeProvider or OSGLApp — highest priority allowlist.'}
              </td>
            </tr>
            <tr>
              <td><strong>2</strong></td>
              <td><code className="uxu-prop-name">config.availableShells / shells</code></td>
              <td>
                {isTR
                  ? 'uxigl.config.json içindeki açık kabuk listesi (ör. ["osgl", "flowgl"]).'
                  : 'Explicit shell list inside uxigl.config.json (e.g. ["osgl", "flowgl"]).'}
              </td>
            </tr>
            <tr>
              <td><strong>3</strong></td>
              <td><code className="uxu-prop-name">config.screens + modules</code></td>
              <td>
                {isTR
                  ? 'npx truncgil-uxigl add screen:... ile projeye eklenen ekranlardan otomatik türetilir.'
                  : 'Auto-derived from screens installed via npx truncgil-uxigl add screen:...'}
              </td>
            </tr>
            <tr>
              <td><strong>4</strong></td>
              <td><code className="uxu-prop-name">undefined</code></td>
              <td>
                {isTR
                  ? 'Hiçbiri verilmezse (vitrin/landing ve geriye dönük uyumluluk) tam katalog gösterilir.'
                  : 'When omitted (showcase/landing & legacy apps), the full catalog is displayed.'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocsCodeBox
        title={isTR ? 'uxigl.config.json + OSGLApp / ThemeProvider' : 'uxigl.config.json + OSGLApp / ThemeProvider'}
        code={isTR ? SHELL_CONFIG_SNIPPET_TR : SHELL_CONFIG_SNIPPET_EN}
        isTR={isTR}
      />
    </div>
  </Card>
);
