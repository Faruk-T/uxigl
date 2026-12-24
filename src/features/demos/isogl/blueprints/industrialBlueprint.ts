import type { IsoBlueprint } from '../domain/types';

/**
 * ============================================================================
 * IsoGL — INDUSTRIAL SITE & WELDING/PIPING QC-QA ERP BLUEPRINT
 * ============================================================================
 */
export const INDUSTRIAL_ERP_BLUEPRINT: IsoBlueprint = {
  id: 'industrial-erp',
  shortLabel: 'Şantiye ERP',
  title: 'Saha & QC/QA Komuta',
  roleLabel: 'Saha Mühendisi',
  gridRadius: 5,
  defaultLinkKind: 'pipeline',
  facilities: [
    {
      id: 'ind-nexus',
      code: 'CMD-00',
      label: 'Saha Komuta',
      spriteKey: 'nexus-core',
      grid: { gx: 0, gy: 0 },
      status: 'active',
      kpi: '96%',
      accent: '#06B6D4',
      isNexus: true,
      modules: [
        {
          id: 'overview',
          label: 'Özet',
          metrics: [
            { label: 'Aktif Hat', value: '6', tone: 'info' },
            { label: 'QC Geçiş', value: '96.4%', tone: 'success' },
            { label: 'Açık İş', value: '18', tone: 'neutral' },
          ],
          items: [
            { id: 'n1', title: 'Boru Hattı A-12', meta: 'Basınç Testi', progress: 88, status: 'active' },
            { id: 'n2', title: 'Kaynak Lot #408', meta: 'RT Onayı', progress: 64, status: 'warning' },
            { id: 'n3', title: 'Su Arıtma Ünitesi', meta: 'Devrede', progress: 100, status: 'active' },
          ],
        },
        {
          id: 'alerts',
          label: 'Durum',
          metrics: [
            { label: 'Normal', value: '6', tone: 'success' },
            { label: 'Uyarı', value: '1', tone: 'warning' },
          ],
          items: [
            { id: 'a1', title: 'Vana Basıncı B-04', meta: '4.8 bar', progress: 72, status: 'warning' },
            { id: 'a2', title: 'Jeneratör Yedek', meta: 'Hazır', progress: 100, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'ind-depot',
      code: 'DEP-01',
      label: 'Malzeme Deposu',
      spriteKey: 'warehouse-depot',
      grid: { gx: -2, gy: -1 },
      status: 'active',
      kpi: '1.4K',
      accent: '#F59E0B',
      modules: [
        {
          id: 'stock',
          label: 'Stok',
          metrics: [
            { label: 'Çelik Boru', value: '420m', tone: 'info' },
            { label: 'Elektrot', value: '88%', tone: 'success' },
            { label: 'Flanş', value: '310', tone: 'neutral' },
          ],
          items: [
            { id: 's1', title: 'DN200 Karbon Boru', meta: 'Stok Yeterli', progress: 86, status: 'active' },
            { id: 's2', title: 'E7018 Kaynak Teli', meta: 'Sevk Edildi', progress: 74, status: 'active' },
          ],
        },
        {
          id: 'dispatch',
          label: 'Sevk',
          metrics: [
            { label: 'Bekleyen', value: '4', tone: 'warning' },
            { label: 'Teslim', value: '19', tone: 'success' },
          ],
          items: [
            { id: 'd1', title: 'Atölye B-2 Çıkışı', meta: 'Yolda', progress: 60, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'ind-factory',
      code: 'PRD-02',
      label: 'Üretim Atölyesi',
      spriteKey: 'factory-workshop',
      grid: { gx: -1, gy: 2 },
      status: 'active',
      kpi: '14/16',
      accent: '#F97316',
      modules: [
        {
          id: 'orders',
          label: 'İş Emirleri',
          metrics: [
            { label: 'Aktif', value: '14', tone: 'info' },
            { label: 'Tamam', value: '87%', tone: 'success' },
          ],
          items: [
            { id: 'o1', title: 'Spool #SP-214', meta: 'Kesim & Büküm', progress: 92, status: 'active' },
            { id: 'o2', title: 'Manifold #MN-09', meta: 'Montaj', progress: 55, status: 'active' },
          ],
        },
        {
          id: 'lines',
          label: 'Hatlar',
          metrics: [
            { label: 'CNC-1', value: 'Aktif', tone: 'success' },
            { label: 'CNC-2', value: 'Aktif', tone: 'success' },
          ],
          items: [
            { id: 'l1', title: 'Prefabs Hattı 1', meta: '94% Verim', progress: 94, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'ind-qc',
      code: 'QC-03',
      label: 'Kaynak QC/QA',
      spriteKey: 'welding-qc',
      grid: { gx: 2, gy: 1 },
      status: 'warning',
      kpi: '98.1%',
      accent: '#3B82F6',
      modules: [
        {
          id: 'welds',
          label: 'Kaynak Test',
          metrics: [
            { label: 'NDT Onay', value: '128', tone: 'success' },
            { label: 'Tekrar', value: '2', tone: 'warning' },
            { label: 'WPS', value: '12', tone: 'info' },
          ],
          items: [
            { id: 'w1', title: 'W-408 Ultrasonik', meta: 'Onaylandı', progress: 100, status: 'active' },
            { id: 'w2', title: 'W-411 Radyografi', meta: 'İncelemede', progress: 48, status: 'warning' },
          ],
        },
        {
          id: 'certs',
          label: 'Onay',
          metrics: [
            { label: 'QA Paket', value: '9/10', tone: 'success' },
          ],
          items: [
            { id: 'c1', title: 'ISO 3834 Dosyası', meta: 'Hazır', progress: 95, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'ind-piping',
      code: 'PIP-04',
      label: 'Borulama & Su',
      spriteKey: 'piping-water',
      grid: { gx: 2, gy: -2 },
      status: 'active',
      kpi: '6.2 bar',
      accent: '#0EA5E9',
      modules: [
        {
          id: 'pipes',
          label: 'Hatlar',
          metrics: [
            { label: 'Debi', value: '420 m³/h', tone: 'info' },
            { label: 'Basınç', value: '6.2 bar', tone: 'success' },
          ],
          items: [
            { id: 'p1', title: 'Soğutma Devresi', meta: 'Stabil', progress: 100, status: 'active' },
            { id: 'p2', title: 'Hidrostatik Test', meta: 'Aşama 2/3', progress: 68, status: 'active' },
          ],
        },
        {
          id: 'valves',
          label: 'Basınç',
          metrics: [
            { label: 'Vana Açık', value: '24/24', tone: 'success' },
          ],
          items: [
            { id: 'v1', title: 'Ana Kolektör', meta: 'Nominal', progress: 96, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'ind-power',
      code: 'PWR-05',
      label: 'Enerji & Güç',
      spriteKey: 'power-plant',
      grid: { gx: -3, gy: 1 },
      status: 'active',
      kpi: '480 kW',
      accent: '#10B981',
      modules: [
        {
          id: 'grid',
          label: 'Güç',
          metrics: [
            { label: 'Yük', value: '74%', tone: 'success' },
            { label: 'Çıkış', value: '480 kW', tone: 'info' },
          ],
          items: [
            { id: 'g1', title: 'Trafo Merkezi 1', meta: 'Nominal', progress: 74, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'ind-hse',
      code: 'HSE-06',
      label: 'İSG & Denetim',
      spriteKey: 'security-gate',
      grid: { gx: 0, gy: -3 },
      status: 'active',
      kpi: '142g',
      accent: '#14B8A6',
      modules: [
        {
          id: 'audit',
          label: 'Kontrol',
          metrics: [
            { label: 'Kazasız', value: '142 Gün', tone: 'success' },
            { label: 'İzinler', value: '22', tone: 'info' },
          ],
          items: [
            { id: 'h1', title: 'Sıcak Çalışma İzni', meta: 'Onaylı', progress: 100, status: 'active' },
          ],
        },
      ],
    },
  ],
  links: [
    { id: 'l-1', fromId: 'ind-depot', toId: 'ind-factory', kind: 'workflow', label: 'Malzeme', flowState: 'flowing' },
    { id: 'l-2', fromId: 'ind-factory', toId: 'ind-qc', kind: 'pipeline', label: 'Kaynak QC', flowState: 'flowing' },
    { id: 'l-3', fromId: 'ind-qc', toId: 'ind-piping', kind: 'pipeline', label: 'Borulama', flowState: 'alert' },
    { id: 'l-4', fromId: 'ind-piping', toId: 'ind-nexus', kind: 'data', label: 'Telemetri', flowState: 'flowing' },
    { id: 'l-5', fromId: 'ind-power', toId: 'ind-factory', kind: 'power', label: 'Güç', flowState: 'flowing' },
    { id: 'l-6', fromId: 'ind-hse', toId: 'ind-nexus', kind: 'data', label: 'İSG', flowState: 'flowing' },
  ],
  buildCatalog: [
    {
      templateId: 'tpl-qc',
      codePrefix: 'QC',
      label: 'QC/QA İstasyonu',
      spriteKey: 'welding-qc',
      accent: '#3B82F6',
      defaultKpi: '100%',
      modules: [
        {
          id: 'inspect',
          label: 'Test',
          metrics: [{ label: 'Onay', value: '100%', tone: 'success' }],
          items: [{ id: 'i1', title: 'Yeni Test Noktası', meta: 'Hazır', progress: 100, status: 'active' }],
        },
      ],
    },
    {
      templateId: 'tpl-pipe',
      codePrefix: 'PIP',
      label: 'Borulama Ünitesi',
      spriteKey: 'piping-water',
      accent: '#0EA5E9',
      defaultKpi: '5.5 bar',
      modules: [
        {
          id: 'flow',
          label: 'Akış',
          metrics: [{ label: 'Basınç', value: '5.5 bar', tone: 'info' }],
          items: [{ id: 'f1', title: 'Yardımcı Hat', meta: 'Devrede', progress: 100, status: 'active' }],
        },
      ],
    },
    {
      templateId: 'tpl-depot',
      codePrefix: 'DEP',
      label: 'Saha Deposu',
      spriteKey: 'warehouse-depot',
      accent: '#F59E0B',
      defaultKpi: '92%',
      modules: [
        {
          id: 'stock',
          label: 'Stok',
          metrics: [{ label: 'Doluluk', value: '92%', tone: 'info' }],
          items: [{ id: 'st1', title: 'Yedek Stok', meta: 'Aktif', progress: 92, status: 'active' }],
        },
      ],
    },
    {
      templateId: 'tpl-power',
      codePrefix: 'PWR',
      label: 'Enerji Ünitesi',
      spriteKey: 'power-plant',
      accent: '#10B981',
      defaultKpi: '250 kW',
      modules: [
        {
          id: 'pwr',
          label: 'Güç',
          metrics: [{ label: 'Çıkış', value: '250 kW', tone: 'success' }],
          items: [{ id: 'pw1', title: 'Yedek Ünite', meta: 'Hazır', progress: 100, status: 'active' }],
        },
      ],
    },
  ],
};
