# AgentMan (`AgoraGLDemo` — `src/features/demos/AgoraGLDemo.tsx`)

Dark ve Light tema uyumlu, macOS pencere başlığı olmadan tasarlanmış çoklu ajan orkestrasyon ve canlı telemetri çalışma alanı.

- **Rota:** `/demos/agentman` (alias: `agentman`, `agent-man`, `agoragl`, `agora`, `agent-mesh`)
- **Landing Kategorisi:** `agent-ops` (*Ajan & DevOps* / *Agent & DevOps*)
- **Seçici Kurulum (CLI):** `npx truncgil-uxigl add screen:agoragl`

## Props

| Prop | Tip | Varsayılan | Açıklama |
| :--- | :--- | :--- | :--- |
| `onNavigate` | `(sectionId: string, subItemId?: string) => void` | `undefined` | Üst uygulama kabuğuna navigasyon geri çağrısı |
| `machines` | `readonly AgoraMachineGroup[]` | `AGORA_MACHINES` | Makine → klasör → ajan hiyerarşisi |
| `initialTab` | `'conversation' \| 'terminal' \| 'files' \| 'changes'` | `'conversation'` | Başlangıçta aktif olacak çalışma alanı sekmesi |

## Modüler Alt Bileşenler (`src/features/demos/agoragl/`)

- **`AgoraTopbar.tsx`** — Breadcrumb (`Agents > Agora > claude-code · violet 305`), sekmeli geçiş (`Conversation`, `Terminal`, `Files`, `Changes`), **Performans / Kalite (Liquid Glass)** anahtarı (`QualityModeToggle`), tema değiştirici, `Restart` ve `Stop/Start` aksiyonları.
- **`AgoraSidebar.tsx`** — `Filter agents` (`⌘F`) araması, yeni makine ekleme (`+`) butonu, Material Icon işletim sistemi simgeli sunucular (`Windows Server`, `Ubuntu 24.04`, `macOS Studio`), `Leader` rozeti ve alt durum çubuğu (`5 machines online · 18 working · 314 unread`).
- **`AgoraAddMachineModal.tsx`** & **`agoraMachineOs.ts`** — `Ubuntu`, `Windows`, `macOS`, `Linux`, `Docker` işletim sistemlerini Material Icon (`GoogleIcon`) kartlarıyla seçip yeni sunucu/ajan ekleme modalı.
- **`SkillIcon.tsx`** & **`skillIcons.json`** — `LelouchFR/skill-icons` CDN tabanlı, SOLID/Open-Closed uyumlu JSON ikon kayıt defteri ve çevrimdışı Lucide fallback bileşeni (`Files` ve `Changes` sekmelerinde kullanılır).
- **`AgoraConversationView.tsx`** — 5 aşamalı yatay pipeline stepper, semantik adım kartları (`01`–`05`), `Agent Output (Full Transcript)` tooltip popover, alt mesaj bestecisi ve `Bypass permissions` anahtarı.
- **`AgoraTerminalView.tsx`** — Çoklu kabuk oturumu (`shell-1`, `shell-2`, `shell-3`), renkli log akışı, kopyalama/temizleme ve etkileşimli `$` komut girişi.
- **`AgoraFilesView.tsx`** — Dosya ağacı filtresi, git durum rozetleri (`M`, `A`), satır numaralı **syntax-highlighted** kaynak görüntüleyici (`highlightCode.tsx`) ve kopyalama.
- **`AgoraChangesView.tsx`** — Diff özeti (`+148 / -23`), dosya bazlı stage/unstage, `Unified` ve `Split` görünüm anahtarı.
- **`AgoraTelemetryRail.tsx`** — `Context` & `Auto-Compact` SVG halkaları, `Cost & Spend` sparkline kartı, `Token Usage` çubuğu, `Resources` (CPU/RAM + Terminal bağlantılı `running shell`) ve `Session` özeti.
- **`useAgoraPaneResize.ts`** — Sol ve sağ paneller için sürükle-bırak (`pointer`), klavye (`ArrowLeft` / `ArrowRight` / `Home`) ve çift tıkla sıfırlama destekli genişlik kontrolü (`220px`–`480px`).
- **`buildAgoraCommandActions.tsx`** — `⌘K` / `Ctrl+K` için AgoraGL temasına uyumlu komut paleti içerikleri (ajanlar, sekmeler, terminal oturumları, çalışma alanı dosyaları, diff dosyaları ve hızlı aksiyonlar).

## Stil & Tema Modülleri

- `agora.theme.css` — Light (`.ag-shell`) ve Dark (`.ag-shell.is-dark`) CSS değişkenleri (`--ag-*`).
- `agora.layout.css` — 52px topbar, 3 kolonlu yeniden boyutlandırılabilir grid ve mobil yan çekmece.
- `agora.conversation.css` — Pipeline stepper, semantik adım kartları, popover ve composer.
- `agora.views.css` — Terminal, Files, Changes (Unified & Split) ve Telemetry ray stilleri.
- `agora.scroll.css` — Resize tutamaçları ve yalnızca ihtiyaç anında (hover/focus/taşma) görünen ince scrollbar kuralları.
- `agora.glass.css` — Kalite modunda (`.ag-shell.is-quality`) etkinleşen ambient aurora ve optik Liquid Glass cam yüzeyleri (Performans modunda sıfır `backdrop-filter` maliyeti).
- `agora.cmd.css` — AgoraGL temasına uyumlu `⌘K` komut paleti stilleri.
- `agora.syntax.css` — Light ve Dark temada WCAG AA uyumlu TypeScript/JSON sözdizimi renklendirme tokenları.

## Kullanım / Usage

```tsx
import { ThemeProvider, ToastProvider } from 'truncgil-uxigl/core';
import { AgoraGLDemo } from 'truncgil-uxigl/demos';
import 'truncgil-uxigl/styles';

export function App() {
  return (
    <ThemeProvider defaultMode="dark">
      <ToastProvider>
        <AgoraGLDemo initialTab="conversation" />
      </ToastProvider>
    </ThemeProvider>
  );
}
```
