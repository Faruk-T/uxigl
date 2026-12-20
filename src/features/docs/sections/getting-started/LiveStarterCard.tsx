import React, { useState } from 'react';
import { Lock, Mail, Sparkles } from 'lucide-react';
import { Badge, Button, Input, Switch } from '../../../../components/primitives';
import { Card } from '../../../../components/composites';
import { useToast } from '../../../../providers/ToastProvider';
import { DocsCodeBox } from '../../components/DocsCodeBox';
import { QUICK_START_COMPONENT_SNIPPET } from '../../data/gettingStartedSnippets';

export interface LiveStarterCardProps {
  isTR: boolean;
}

export const LiveStarterCard: React.FC<LiveStarterCardProps> = ({ isTR }) => {
  const { notify } = useToast();
  const [demoEmail, setDemoEmail] = useState('mimar@uxigl.dev');
  const [demoPass, setDemoPass] = useState('••••••••••••');
  const [demoRemember, setDemoRemember] = useState(true);

  return (
    <Card
      variant="glass"
      padding="md"
      eyebrow={isTR ? 'ADIM 3 • CANLI İLK ÖRNEK' : 'STEP 3 • LIVE STARTER'}
      title={
        isTR
          ? 'Canlı Başlangıç Örneği: Kodu İncele ve Sağda Dene'
          : 'Live Quick Start: Inspect Code & Test Live'
      }
      subtitle={
        isTR
          ? 'Sağdaki interaktif kart, soldaki TSX kodunun birebir çalışan çıktısıdır'
          : 'The interactive card on the right is the live output of the TSX code on the left'
      }
    >
      <div className="uxu-stage-grid-2" id="doc-sec-live-starter">
        <DocsCodeBox
          title="QuickWorkspaceCard.tsx"
          code={QUICK_START_COMPONENT_SNIPPET}
          isTR={isTR}
        />
        <Card
          variant="glass"
          title="uxiGL Çalışma Alanına Bağlan"
          subtitle="Liquid Glass Cam Yüzeyi × Dinamik Tonal Kontroller"
          headerAction={
            <Badge tone="success" pulse>
              Hazır
            </Badge>
          }
        >
          <div className="uxu-stack-md">
            <Input
              label="Kurumsal E-Posta"
              value={demoEmail}
              onChange={setDemoEmail}
              leadingIcon={<Mail size={16} />}
              clearable
            />
            <Input
              label="Erişim Anahtarı"
              type="password"
              value={demoPass}
              onChange={setDemoPass}
              leadingIcon={<Lock size={16} />}
            />
            <Switch
              label="Oturumu Açık Tut ve Tema Tercihlerini Eşitle"
              value={demoRemember}
              onChange={setDemoRemember}
              tone="primary"
            />
            <Button
              variant="filled"
              fullWidth
              leadingIcon={<Sparkles size={16} />}
              onClick={() =>
                notify({
                  title: isTR ? 'Bağlantı Kuruldu' : 'Connected',
                  description: `${isTR ? 'Hoş geldiniz' : 'Welcome'}, ${demoEmail}`,
                  tone: 'success',
                })
              }
            >
              {isTR ? 'Çalışma Alanını Başlat' : 'Launch Workspace'}
            </Button>
          </div>
        </Card>
      </div>
    </Card>
  );
};

