import React, { useState } from 'react';
import { BarChart3, Download, FolderKanban, GraduationCap, TrendingUp, UserPlus, Users } from 'lucide-react';
import { Card, UxiModuleFinderLayout, type UxiModuleTabSpec } from '../../components/composites';
import { Badge, Button } from '../../components/primitives';

type DemoTabId = 'roster' | 'leads' | 'summary' | 'groups' | 'reports';

const DEMO_TABS: ReadonlyArray<UxiModuleTabSpec<DemoTabId>> = [
  {
    id: 'roster',
    label: 'Öğrenci Listesi',
    count: 145,
    group: 'Kayıt & Aday',
    accentHex: '#0284c7',
    icon: <GraduationCap size={14} />,
  },
  {
    id: 'leads',
    label: 'Ön Görüşme & Aday',
    count: 18,
    group: 'Kayıt & Aday',
    accentHex: '#059669',
    icon: <TrendingUp size={14} />,
  },
  {
    id: 'summary',
    label: 'Kayıt Özeti',
    count: 145,
    group: 'Kayıt & Aday',
    accentHex: '#7c3aed',
    icon: <BarChart3 size={14} />,
  },
  {
    id: 'groups',
    label: 'Öğrenci Grupları',
    count: 6,
    group: 'Gruplar & Analiz',
    accentHex: '#d97706',
    icon: <Users size={14} />,
  },
  {
    id: 'reports',
    label: 'Dönem Raporları',
    count: 12,
    group: 'Gruplar & Analiz',
    accentHex: '#4f46e5',
    icon: <FolderKanban size={14} />,
  },
];

const SAMPLE_ROWS = [
  { no: '378', name: 'Zeynep Arslan', grade: '12 / Fen-A', type: 'Kesin Kayıt', status: 'Aktif' },
  { no: '377', name: 'Kerem Yılmaz', grade: '11 / Sayısal-B', type: 'Kayıt Yenileme', status: 'Aktif' },
  { no: '376', name: 'Elif Naz Demir', grade: '10 / Anadolu-A', type: 'Ön Kayıt', status: 'Görüşmede' },
  { no: '375', name: 'Mert Can Kaya', grade: '9 / Hazırlık', type: 'Kesin Kayıt', status: 'Aktif' },
];

export const FinderSidebarShowcaseCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DemoTabId>('roster');
  const currentSpec = DEMO_TABS.find((t) => t.id === activeTab) ?? DEMO_TABS[0];

  return (
    <Card
      variant="glass"
      padding="md"
      title="Modül İçi Finder Sol Menü & Kabuk (UxiFinderSidebar + UxiModuleFinderLayout)"
      subtitle="Apple HIG Split-View prensibiyle gruplu renkli squircle ikonlar, sayısal rozetler ve daraltılabilir başlık çubuğu."
    >
      <div data-testid="uxi-finder-showcase-card" style={{ paddingTop: 4 }}>
        <UxiModuleFinderLayout<DemoTabId>
          moduleTitle="Öğrenciler"
          moduleIcon={<GraduationCap size={15} />}
          moduleGradient="linear-gradient(135deg, #0284c7, #2563eb)"
          tabs={DEMO_TABS}
          active={activeTab}
          onChange={setActiveTab}
          titleBadgesSlot={<Badge tone="primary">{currentSpec.count} Kayıt</Badge>}
          actionsSlot={
            <>
              <Button size="xs" variant="outlined" leadingIcon={<Download size={13} />}>
                Dışa Aktar
              </Button>
              <Button size="xs" variant="filled" leadingIcon={<UserPlus size={13} />}>
                İlk Kayıt Oluştur
              </Button>
            </>
          }
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
            {[
              { label: 'Aktif Kayıt', value: '145', note: '2026–2027 Akademik Yılı', color: '#0284c7' },
              { label: 'Ön Görüşme Havuzu', value: '18', note: 'Bu hafta +5 yeni aday', color: '#059669' },
              { label: 'Kayıt Yenileme Oranı', value: '%88.4', note: 'Hedef eşik üzerinde', color: '#7c3aed' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: '1px solid var(--uxu-border-subtle)',
                  borderLeft: `3px solid ${kpi.color}`,
                  background: 'var(--uxu-surface-elevated)',
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 650, color: 'var(--uxu-text-secondary)' }}>{kpi.label}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--uxu-text-primary)', marginTop: 2 }}>{kpi.value}</div>
                <div style={{ fontSize: 11, color: 'var(--uxu-text-muted)', marginTop: 2 }}>{kpi.note}</div>
              </div>
            ))}
          </div>

          <div
            style={{
              borderRadius: 12,
              border: '1px solid var(--uxu-border-subtle)',
              background: 'var(--uxu-surface-elevated)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '10px 14px',
                borderBottom: '1px solid var(--uxu-border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 12.5,
                fontWeight: 700,
                color: 'var(--uxu-text-primary)',
              }}
            >
              <span>{currentSpec.label} Görünümü</span>
              <span style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--uxu-text-muted)' }}>
                Sol üstteki düğme ile menü daraltılabilir
              </span>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: 'var(--uxu-surface-tonal)', textAlign: 'left', color: 'var(--uxu-text-secondary)' }}>
                  <th style={{ padding: '9px 14px' }}>No</th>
                  <th style={{ padding: '9px 14px' }}>Ad Soyad</th>
                  <th style={{ padding: '9px 14px' }}>Sınıf / Şube</th>
                  <th style={{ padding: '9px 14px' }}>Kayıt Türü</th>
                  <th style={{ padding: '9px 14px' }}>Durum</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_ROWS.map((r) => (
                  <tr key={r.no} style={{ borderTop: '1px solid var(--uxu-border-subtle)', color: 'var(--uxu-text-primary)' }}>
                    <td style={{ padding: '9px 14px', fontFamily: 'var(--uxu-font-mono)' }}>#{r.no}</td>
                    <td style={{ padding: '9px 14px', fontWeight: 650 }}>{r.name}</td>
                    <td style={{ padding: '9px 14px', color: 'var(--uxu-text-secondary)' }}>{r.grade}</td>
                    <td style={{ padding: '9px 14px' }}>{r.type}</td>
                    <td style={{ padding: '9px 14px' }}>
                      <Badge tone={r.status === 'Aktif' ? 'success' : 'info'}>{r.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </UxiModuleFinderLayout>
      </div>
    </Card>
  );
};
