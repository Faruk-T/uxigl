import type { IsoBlueprint } from '../domain/types';

/**
 * ============================================================================
 * IsoGL — EDUCATION CAMPUS ERP BLUEPRINT
 * ============================================================================
 */
export const CAMPUS_ERP_BLUEPRINT: IsoBlueprint = {
  id: 'campus-erp',
  shortLabel: 'Kampüs ERP',
  title: 'Eğitim Kampüsü Komuta',
  roleLabel: 'Kurum Yöneticisi',
  gridRadius: 5,
  defaultLinkKind: 'workflow',
  facilities: [
    {
      id: 'cmp-nexus',
      code: 'YNT-00',
      label: 'Yönetim',
      spriteKey: 'nexus-core',
      grid: { gx: 0, gy: 0 },
      status: 'active',
      kpi: '1.280',
      accent: '#6366F1',
      isNexus: true,
      modules: [
        {
          id: 'summary',
          label: 'Özet',
          metrics: [
            { label: 'Öğrenci', value: '1.280', tone: 'info' },
            { label: 'Devam', value: '94%', tone: 'success' },
            { label: 'Birim', value: '6', tone: 'neutral' },
          ],
          items: [
            { id: 'cs1', title: 'Güz Dönemi', meta: 'Aktif', progress: 78, status: 'active' },
            { id: 'cs2', title: 'Veli Toplantısı', meta: 'Cuma 14:00', progress: 50, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'cmp-school',
      code: 'OKL-01',
      label: 'Okul Binası',
      spriteKey: 'school-campus',
      grid: { gx: -2, gy: 1 },
      status: 'active',
      kpi: '32 Sınıf',
      accent: '#F97316',
      modules: [
        {
          id: 'classes',
          label: 'Sınıflar',
          metrics: [
            { label: 'Derslik', value: '32', tone: 'info' },
            { label: 'Yoklama', value: '95%', tone: 'success' },
          ],
          items: [
            { id: 'cl1', title: '9-A Matematik', meta: 'Derste', progress: 100, status: 'active' },
            { id: 'cl2', title: '11-B Fizik Lab', meta: 'Deney', progress: 80, status: 'active' },
          ],
        },
        {
          id: 'exams',
          label: 'Sınav',
          metrics: [
            { label: 'Ortalama', value: '82.4', tone: 'success' },
          ],
          items: [
            { id: 'ex1', title: 'Deneme #04', meta: 'Okundu', progress: 100, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'cmp-finance',
      code: 'MHS-02',
      label: 'Muhasebe',
      spriteKey: 'finance-admin',
      grid: { gx: 2, gy: 1 },
      status: 'active',
      kpi: '91%',
      accent: '#10B981',
      modules: [
        {
          id: 'billing',
          label: 'Tahsilat',
          metrics: [
            { label: 'Tahsilat', value: '91%', tone: 'success' },
            { label: 'Geciken', value: '14', tone: 'warning' },
          ],
          items: [
            { id: 'f1', title: 'Ekim Taksitleri', meta: 'Tamamlandı', progress: 91, status: 'active' },
            { id: 'f2', title: 'Burs Dağılımı', meta: 'Onaylı', progress: 100, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'cmp-lms',
      code: 'LMS-03',
      label: 'Kütüphane & LMS',
      spriteKey: 'library-lms',
      grid: { gx: 1, gy: -2 },
      status: 'active',
      kpi: '4.6K',
      accent: '#8B5CF6',
      modules: [
        {
          id: 'courses',
          label: 'İçerik',
          metrics: [
            { label: 'Modül', value: '184', tone: 'info' },
            { label: 'Aktif', value: '890', tone: 'success' },
          ],
          items: [
            { id: 'lm1', title: 'Video Dersler', meta: 'Yayında', progress: 100, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'cmp-it',
      code: 'BT-04',
      label: 'BT & Sunucu',
      spriteKey: 'power-plant',
      grid: { gx: -2, gy: -2 },
      status: 'active',
      kpi: '99.9%',
      accent: '#0EA5E9',
      modules: [
        {
          id: 'infra',
          label: 'Ağ',
          metrics: [
            { label: 'Uptime', value: '99.9%', tone: 'success' },
          ],
          items: [
            { id: 'it1', title: 'Kampüs Wi-Fi', meta: 'Stabil', progress: 99, status: 'active' },
          ],
        },
      ],
    },
    {
      id: 'cmp-sec',
      code: 'GVN-05',
      label: 'Güvenlik',
      spriteKey: 'security-gate',
      grid: { gx: 0, gy: 3 },
      status: 'active',
      kpi: 'Açık',
      accent: '#14B8A6',
      modules: [
        {
          id: 'gates',
          label: 'Giriş',
          metrics: [
            { label: 'Turnike', value: '4/4', tone: 'success' },
          ],
          items: [
            { id: 'gt1', title: 'Ana Kapı', meta: 'Kartlı Geçiş', progress: 100, status: 'active' },
          ],
        },
      ],
    },
  ],
  links: [
    { id: 'cl-1', fromId: 'cmp-school', toId: 'cmp-nexus', kind: 'workflow', label: 'Yoklama', flowState: 'flowing' },
    { id: 'cl-2', fromId: 'cmp-nexus', toId: 'cmp-finance', kind: 'workflow', label: 'Kayıt/Ücret', flowState: 'flowing' },
    { id: 'cl-3', fromId: 'cmp-it', toId: 'cmp-lms', kind: 'data', label: 'LMS Veri', flowState: 'flowing' },
    { id: 'cl-4', fromId: 'cmp-lms', toId: 'cmp-school', kind: 'data', label: 'Dersler', flowState: 'flowing' },
    { id: 'cl-5', fromId: 'cmp-sec', toId: 'cmp-school', kind: 'workflow', label: 'Giriş', flowState: 'flowing' },
  ],
  buildCatalog: [
    {
      templateId: 'tpl-school',
      codePrefix: 'OKL',
      label: 'Ek Derslik',
      spriteKey: 'school-campus',
      accent: '#F97316',
      defaultKpi: '12 Sınıf',
      modules: [
        {
          id: 'cls',
          label: 'Sınıflar',
          metrics: [{ label: 'Derslik', value: '12', tone: 'info' }],
          items: [{ id: 'c1', title: 'Yeni Blok', meta: 'Hazır', progress: 100, status: 'active' }],
        },
      ],
    },
    {
      templateId: 'tpl-admin',
      codePrefix: 'IDR',
      label: 'İdari Birim',
      spriteKey: 'finance-admin',
      accent: '#10B981',
      defaultKpi: 'Aktif',
      modules: [
        {
          id: 'adm',
          label: 'İşler',
          metrics: [{ label: 'Personel', value: '18', tone: 'success' }],
          items: [{ id: 'ad1', title: 'Evrak Takip', meta: 'Aktif', progress: 100, status: 'active' }],
        },
      ],
    },
    {
      templateId: 'tpl-lms',
      codePrefix: 'KTP',
      label: 'Etüt & Lab',
      spriteKey: 'library-lms',
      accent: '#8B5CF6',
      defaultKpi: '48 Kişi',
      modules: [
        {
          id: 'lab',
          label: 'Salon',
          metrics: [{ label: 'Kapasite', value: '48', tone: 'info' }],
          items: [{ id: 'lb1', title: 'Bilgisayar Lab', meta: 'Açık', progress: 100, status: 'active' }],
        },
      ],
    },
  ],
};
