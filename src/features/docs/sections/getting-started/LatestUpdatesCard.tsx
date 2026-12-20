import React from 'react';
import { Card } from '../../../../components/composites';

export interface LatestUpdatesCardProps {
  isTR: boolean;
}

export const LatestUpdatesCard: React.FC<LatestUpdatesCardProps> = ({ isTR }) => {
  const items = [
    {
      title: isTR ? 'OSGL Masaüstü & Widget’lar' : 'OSGL Desktop & Widgets',
      desc: isTR
        ? 'Sürüklenebilir pencereler, TimeFlow, Todo ve verimlilik widget’ları ile macOS benzeri kabuk.'
        : 'Draggable windows, TimeFlow, Todo, and productivity widgets in a desktop shell.',
    },
    {
      title: isTR ? 'Tema Stüdyosu Çekmecesi' : 'Theme Studio Drawer',
      desc: isTR
        ? 'Sürüklenebilir/boyutlandırılabilir canlı tema editörü ve tek tıkla CSS/JSON dışa aktarım.'
        : 'Draggable/resizable live theme editor with one-click CSS/JSON export.',
    },
    {
      title: isTR ? 'Takvim & Mesajlaşma' : 'Calendar & Messenger',
      desc: isTR
        ? '4 görünümlü sürükle-bırak takvim ve SOLID mimarili kurumsal sohbet modülü.'
        : '4-view drag-and-drop calendar and SOLID-architected enterprise chat module.',
    },
    {
      title: isTR ? '6 Tam Uygulama Şablonu' : '6 Full App Templates',
      desc: isTR
        ? 'EnterpriseGL, FlowGL, CargoGL, SynthGL, OSGL ve TesseraGL hazır şablonları.'
        : 'Ready-made EnterpriseGL, FlowGL, CargoGL, SynthGL, OSGL, and TesseraGL apps.',
    },
  ];

  return (
    <Card
      id="doc-sec-osgl-features"
      variant="glass"
      padding="md"
      eyebrow={isTR ? 'YENİ ÖZELLİKLER • SÜRÜM NOTLARI' : 'NEW FEATURES • RELEASE NOTES'}
      title={
        isTR
          ? 'Son Geliştirmeler: OSGL Masaüstü, Tema Stüdyosu & FileManGL'
          : 'Recent Updates: OSGL Desktop, Theme Studio & FileManGL'
      }
      subtitle={
        isTR
          ? 'Takvim, Mesajlaşma, OSGL masaüstü widget’ları, özelleştirilebilir tema stüdyosu ve 6 tam uygulama şablonu.'
          : 'Calendar, Messenger, OSGL desktop widgets, Theme Studio drawer, and 6 full app templates.'
      }
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 12,
        }}
      >
        {items.map((item) => (
          <div
            key={item.title}
            style={{
              padding: 12,
              borderRadius: 12,
              background: 'var(--uxu-surface-tonal)',
              border: '1px solid var(--uxu-border-subtle)',
            }}
          >
            <strong style={{ fontSize: '0.86rem' }}>{item.title}</strong>
            <p
              style={{
                margin: '6px 0 0',
                fontSize: '0.78rem',
                color: 'var(--uxu-text-secondary)',
                lineHeight: 1.5,
              }}
            >
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
};

