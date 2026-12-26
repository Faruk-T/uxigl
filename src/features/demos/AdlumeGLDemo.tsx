import React, { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarDays,
  FileText,
  LayoutGrid,
  LogOut,
  Mail,
  Megaphone,
  Moon,
  MoreHorizontal,
  Search,
  Settings,
  Share2,
  SlidersHorizontal,
  Users,
  Video,
  ThumbsUp,
  Package,
} from 'lucide-react';
import { useToast } from '../../providers/ToastProvider';

export interface AdlumeGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  onOpenThemeStudio?: () => void;
}

/* Tüm vurgu renkleri tema (Tema Stüdyosu) ile değişir. */
const P = 'var(--uxu-primary, #5b2d8e)';
const P_DARK = 'color-mix(in srgb, var(--uxu-primary, #5b2d8e) 62%, #0b0614)';
const P_SOFT = 'color-mix(in srgb, var(--uxu-primary, #5b2d8e) 12%, transparent)';
const A = 'var(--uxu-warning, #f59e0b)';
const A_SOFT = 'color-mix(in srgb, var(--uxu-warning, #f59e0b) 18%, transparent)';
const OK = 'var(--uxu-success, #10b981)';
const BAD = 'var(--uxu-danger, #f43f5e)';
const LINE = 'var(--uxu-border-subtle, rgba(15,23,42,.08))';
const MUTED = 'var(--uxu-text-secondary, #64748b)';

const CARD: React.CSSProperties = {
  background: 'var(--uxu-bg-elevated, #fff)',
  border: `1px solid ${LINE}`,
  borderRadius: 24,
  boxShadow: '0 6px 22px rgba(30, 20, 60, 0.06)',
  padding: 20,
  minWidth: 0,
};
const PILL: React.CSSProperties = {
  border: `1px solid ${LINE}`,
  background: 'var(--uxu-bg-elevated, #fff)',
  color: 'inherit',
  borderRadius: 999,
  padding: '8px 16px',
  fontSize: 12.5,
  fontWeight: 600,
  cursor: 'pointer',
};
const ROUND: React.CSSProperties = {
  width: 36,
  height: 36,
  borderRadius: '50%',
  border: `1px solid ${LINE}`,
  background: 'var(--uxu-bg-elevated, #fff)',
  color: 'inherit',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
};

const DAYS = [
  { d: 'Mon', n: 7 },
  { d: 'Tue', n: 8, tag: 'HEA', warm: true },
  { d: 'Wed', n: 9 },
  { d: 'Thu', n: 10, tag: 'ACE', warm: true },
  { d: 'Fri', n: 11 },
  { d: 'Sat', n: 12 },
  { d: 'Sun', n: 13 },
];
const RATING = [14, 22, 34, 40, 26, 44, 56, 62, 30, 38];
const QUARTERS = [
  { q: 'Q1 2025', v: 160, delta: '+12K', up: true, total: '$171.2' },
  { q: 'Q2 2025', v: 120, delta: '-48K', up: false, total: '$122.8' },
  { q: 'Q3 2025', v: 190, delta: '+94K', up: true, total: '$216.4' },
  { q: 'Q1 2026', v: 280, delta: '+46K', up: true, total: '$246.39' },
  { q: 'Q2 2026', v: 110, delta: '-124K', up: false, total: '$98.1' },
  { q: 'Q3 2026', v: 215, delta: '+88K', up: true, total: '$224.7' },
];
const PLATFORMS = [
  { k: 'a', name: 'Amazon', prod: '97,218', total: '$172,855.36', up: true },
  { k: 'A', name: 'Alibaba', prod: '79,358', total: '$98,726.19', up: false },
  { k: 'S', name: 'Shopify', prod: '64,120', total: '$84,310.50', up: true },
  { k: 'e', name: 'eBay', prod: '41,890', total: '$52,140.00', up: true },
];

const Gauge: React.FC<{ active: number; onPick: (i: number) => void }> = ({ active, onPick }) => {
  const segs = [
    { w: 48, c: A },
    { w: 31, c: P },
    { w: 21, c: 'color-mix(in srgb, var(--uxu-warning, #f59e0b) 45%, #fff)' },
  ];
  const cx = 130;
  const cy = 130;
  const R = 100;
  let start = Math.PI;
  const total = 100;
  return (
    <svg viewBox="0 0 260 150" width="100%" style={{ maxWidth: 300 }} role="img" aria-label="Total Count 13,705">
      {segs.map((s, i) => {
        const a0 = start;
        const a1 = start + (s.w / total) * Math.PI - 0.03;
        start += (s.w / total) * Math.PI;
        const p = (a: number, r: number) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
        const r2 = R - 38;
        const large = a1 - a0 > Math.PI ? 1 : 0;
        return (
          <path
            key={i}
            onClick={() => onPick(i)}
            style={{ cursor: 'pointer' }}
            opacity={active === i ? 1 : 0.8}
            fill={s.c}
            d={`M ${p(a0, R)} A ${R} ${R} 0 ${large} 1 ${p(a1, R)} L ${p(a1, r2)} A ${r2} ${r2} 0 ${large} 0 ${p(a0, r2)} Z`}
          />
        );
      })}
      <text x="130" y="116" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.6">Total Count</text>
      <text x="130" y="140" textAnchor="middle" fontSize="22" fontWeight="800" fill="currentColor">$13,705</text>
    </svg>
  );
};

export const AdlumeGLDemo: React.FC<AdlumeGLDemoProps> = ({ onNavigate, onOpenThemeStudio }) => {
  const { notify } = useToast();
  const toast = (title: string) => notify({ title, tone: 'success' });
  const [top, setTop] = useState('Overview');
  const [day, setDay] = useState(4);
  const [week, setWeek] = useState(2);
  const [rail, setRail] = useState(0);
  const [rate, setRate] = useState(6);
  const [qi, setQi] = useState(3);
  const [seg, setSeg] = useState(0);
  const [file, setFile] = useState('XLS');
  const [joined, setJoined] = useState(false);

  const segInfo = [
    ['December 2026', '$3,917'],
    ['Partners', '$4,248'],
    ['Social', '$2,878'],
  ];
  const q = QUARTERS[qi];

  return (
    <div
      data-testid="adlumegl-root"
      style={{
        minHeight: '100vh',
        padding: 18,
        background: 'var(--uxu-bg-canvas, #eeeef3)',
        color: 'var(--uxu-text-primary, #0f172a)',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      {/* top bar */}
      <style>{`
        .adlume-header {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .adlume-sales-card {
          display: grid;
          grid-template-columns: 64px minmax(0, 1fr);
          gap: 16px;
        }
        .adlume-sales-rail {
          background: ${P_DARK};
          border-radius: 22px;
          padding: 14px 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          min-height: 520px;
        }
        .adlume-platform-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(170px, 190px);
          gap: 18px;
        }
        @media (max-width: 768px) {
          .adlume-header {
            gap: 8px;
          }
          .adlume-sales-card {
            grid-template-columns: minmax(0, 1fr);
          }
          .adlume-sales-rail {
            flex-direction: row;
            flex-wrap: wrap;
            justify-content: center;
            min-height: auto;
            padding: 10px;
          }
          .adlume-platform-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}</style>
      <header className="adlume-header">
        {['Overview', 'Activity', 'Support', 'Settings'].map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={top === t}
            onClick={() => setTop(t)}
            style={{ ...PILL, fontWeight: top === t ? 800 : 600 }}
          >
            {t}
          </button>
        ))}
        <div style={{ flex: 1, textAlign: 'center' }}>
          <button type="button" onClick={() => onNavigate?.('landing')} aria-label="Adlume ana sayfa" style={{ background: 'none', border: 0, cursor: 'pointer', color: 'inherit', fontWeight: 800, fontSize: 17, display: 'inline-flex', gap: 8, alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', gap: 2, alignItems: 'flex-end', height: 16 }}>
              <i style={{ width: 4, height: 8, background: P, borderRadius: 2 }} />
              <i style={{ width: 4, height: 16, background: A, borderRadius: 2 }} />
              <i style={{ width: 4, height: 11, background: P, borderRadius: 2 }} />
            </span>
            Adlume
          </button>
        </div>
        <span style={{ color: MUTED, display: 'inline-flex', gap: 6, alignItems: 'center', fontSize: 12.5 }}>
          <Search size={14} /> Search Something
        </span>
        <button type="button" aria-label="Mesajlar" style={ROUND} onClick={() => toast('Mesaj kutusu')}><Mail size={15} /></button>
        <button type="button" aria-label="Bildirimler" style={ROUND} onClick={() => toast('2 yeni bildirim')}><Bell size={15} /></button>
        <button type="button" aria-label="Tema stüdyosu" style={{ ...ROUND, background: P, color: '#fff', border: 0 }} onClick={onOpenThemeStudio}><SlidersHorizontal size={15} /></button>
        <button type="button" aria-label="Karanlık mod" style={ROUND} onClick={() => toast('Tema modunu Tema Stüdyosu\'ndan değiştirin')}><Moon size={15} /></button>
        <button type="button" onClick={() => toast('Davet bağlantısı kopyalandı')} style={{ ...PILL, background: '#0f0f12', color: '#fff', border: 0 }}>Invite Friend</button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 18, alignItems: 'start' }}>
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <span style={{ width: 48, height: 48, borderRadius: '50%', background: `linear-gradient(135deg, ${A}, ${P})`, color: '#fff', fontWeight: 800, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>CS</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: MUTED }}>Good Evening</div>
              <div style={{ fontSize: 24, fontWeight: 800 }}>Chris Studio</div>
            </div>
            <div style={{ ...CARD, padding: '10px 16px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 30, height: 30, borderRadius: '50%', background: '#0f0f12', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><CalendarDays size={14} /></span>
              <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>11 December<br /><span style={{ color: MUTED, fontWeight: 400 }}>2026</span></div>
            </div>
          </div>

          <section className="adlume-sales-card" style={CARD} aria-label="Sales & Marketing Management">
            <nav className="adlume-sales-rail" aria-label="Yan menü">
              {[LayoutGrid, BarChart3, Megaphone, Users, FileText].map((Icon, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Menü ${i + 1}`}
                  aria-current={rail === i ? 'page' : undefined}
                  onClick={() => setRail(i)}
                  style={{ width: 40, height: 40, borderRadius: 14, border: 0, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: rail === i ? '#fff' : 'transparent', color: rail === i ? P : 'rgba(255,255,255,.7)' }}
                >
                  <Icon size={17} />
                </button>
              ))}
              <div style={{ flex: 1 }} />
              <button type="button" aria-label="Ayarlar" onClick={onOpenThemeStudio} style={{ ...ROUND, background: 'transparent', border: 0, color: A }}><Settings size={17} /></button>
              <button type="button" aria-label="Çıkış" onClick={() => onNavigate?.('landing')} style={{ ...ROUND, background: 'rgba(255,255,255,.14)', border: 0, color: A }}><LogOut size={16} /></button>
            </nav>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 40, height: 40, borderRadius: 14, background: P, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Package size={18} /></span>
                <h2 style={{ margin: 0, fontSize: 19, lineHeight: 1.15, flex: 1 }}>Sales &amp; Marketing<br />Management</h2>
                <button type="button" aria-label="Paylaş" style={ROUND} onClick={() => toast('Paylaşıldı')}><Share2 size={14} /></button>
                <button type="button" aria-label="Diğer" style={ROUND}><MoreHorizontal size={14} /></button>
              </div>

              {/* schedule */}
              <div style={{ border: `1px solid ${LINE}`, borderRadius: 20, padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div><b>Schedule</b> <span style={{ fontSize: 11, color: MUTED }}>December 2026 · 4 Events</span></div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 12, fontWeight: 600 }}>
                    <button type="button" aria-label="Önceki hafta" onClick={() => setWeek((w) => Math.max(1, w - 1))} style={{ ...ROUND, width: 26, height: 26 }}>‹</button>
                    Week {week}
                    <button type="button" aria-label="Sonraki hafta" onClick={() => setWeek((w) => Math.min(4, w + 1))} style={{ ...ROUND, width: 26, height: 26 }}>›</button>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))', gap: 6 }}>
                  {DAYS.map((x, i) => {
                    const on = day === i;
                    return (
                      <button
                        key={x.d}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setDay(i)}
                        style={{ border: `1px solid ${LINE}`, borderRadius: 14, padding: '8px 2px', cursor: 'pointer', fontSize: 11, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, background: on ? P : x.warm ? A_SOFT : 'transparent', color: on ? '#fff' : 'inherit' }}
                      >
                        <span style={{ opacity: 0.7 }}>{x.d}</span>
                        <b style={{ fontSize: 16 }}>{x.n}</b>
                        <span style={{ fontSize: 10, fontWeight: 700, color: on ? '#fff' : A, minHeight: 12 }}>{x.tag ?? '···'}</span>
                      </button>
                    );
                  })}
                </div>
                <div style={{ marginTop: 10, border: `1px solid ${LINE}`, borderRadius: 12, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                  <i style={{ width: 7, height: 7, borderRadius: '50%', background: P }} />
                  <b>Q4 Campaign Sync</b>
                  <span style={{ color: MUTED, flex: 1 }}>Fri 11, 5:30 PM</span>
                  <button type="button" onClick={() => { setJoined(true); toast('Toplantıya katıldınız'); }} style={{ border: 0, background: P_SOFT, color: P, borderRadius: 999, padding: '4px 12px', fontWeight: 700, cursor: 'pointer' }}>
                    <Video size={11} /> {joined ? 'Joined' : 'Join'}
                  </button>
                </div>
              </div>

              {/* target sales */}
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 64px', gap: 12 }}>
                <div style={{ border: `1px solid ${LINE}`, borderRadius: 20, padding: 14, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div><b>Target Sales</b><div style={{ fontSize: 11, color: MUTED }}>Marketplace · Q4 Goal $18,000</div></div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: OK, background: 'color-mix(in srgb, var(--uxu-success, #10b981) 14%, transparent)', borderRadius: 999, padding: '3px 9px', whiteSpace: 'nowrap' }}>↗ +32%</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, margin: '10px 0' }}>
                    <div style={{ border: `1px solid ${LINE}`, borderRadius: 12, padding: 8, fontSize: 11 }}>
                      <span style={{ color: MUTED }}>Goal Progress</span><div style={{ fontWeight: 800, fontSize: 15 }}>76.1%</div>
                    </div>
                    <div style={{ border: `1px solid ${LINE}`, borderRadius: 12, padding: 8, fontSize: 11 }}>
                      <span style={{ color: MUTED }}>Remaining</span><div style={{ fontWeight: 800, fontSize: 15 }}>$4,295 <span style={{ fontSize: 10, background: A_SOFT, color: A, borderRadius: 6, padding: '1px 5px' }}>6d left</span></div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center', fontSize: 11 }}>
                    <span style={{ background: 'var(--uxu-bg-elevated,#fff)', border: `1px solid ${LINE}`, borderRadius: 10, padding: '4px 10px', fontWeight: 700 }} data-testid="gauge-tip">{segInfo[seg][0]} · {segInfo[seg][1]}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}><Gauge active={seg} onPick={setSeg} /></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, flexWrap: 'wrap', gap: 6 }}>
                    <span><i style={{ color: A }}>●</i> Direct <b>48%</b></span>
                    <span><i style={{ color: P }}>●</i> Partners <b>31%</b></span>
                    <span><i style={{ color: A, opacity: 0.6 }}>●</i> Social <b>21%</b></span>
                  </div>
                </div>
                <div style={{ border: `1px solid ${LINE}`, borderRadius: 20, padding: 6, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[['DOC', P], ['XLS', OK], ['PDF', BAD]].map(([f, c]) => (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={file === f}
                      onClick={() => { setFile(f); toast(`${f} dışa aktarılıyor`); }}
                      style={{ flex: 1, borderRadius: 14, border: file === f ? `1.5px solid ${LINE}` : '1.5px solid transparent', background: file === f ? 'var(--uxu-bg-elevated,#fff)' : 'transparent', boxShadow: file === f ? '0 4px 12px rgba(0,0,0,.1)' : 'none', cursor: 'pointer', color: 'inherit', fontSize: 10, fontWeight: 700, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                    >
                      <span style={{ width: 28, height: 28, borderRadius: 9, background: `color-mix(in srgb, ${c} 16%, transparent)`, color: c, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><FileText size={14} /></span>
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
            <section style={{ ...CARD, background: P_DARK, color: '#fff', border: 0 }} aria-label="Stock Product">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 700 }}>
                <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><Package size={16} /> Stock Product</span>
                <span style={{ fontSize: 11, background: 'rgba(255,255,255,.14)', borderRadius: 999, padding: '3px 10px' }}>68% stocked</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', margin: '14px 0' }}>
                <div><div style={{ fontSize: 34, fontWeight: 800 }}>113.963</div><div style={{ fontSize: 11, opacity: 0.7 }}>Active SKU units</div></div>
                <span style={{ background: '#fff', color: BAD, borderRadius: 999, padding: '4px 10px', fontSize: 12, fontWeight: 800 }}>↘ -13</span>
              </div>
              <div style={{ height: 22, borderRadius: 999, background: 'rgba(255,255,255,.12)', padding: 3 }}>
                <div style={{ width: '68%', height: '100%', borderRadius: 999, background: `repeating-linear-gradient(135deg, ${A} 0 6px, color-mix(in srgb, ${A} 70%, #fff) 6px 12px)` }} />
              </div>
            </section>

            <section style={{ ...CARD, background: A, border: 0, color: '#2a1500' }} aria-label="Sales Rating">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 700 }}>
                <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><ThumbsUp size={16} /> Sales Rating</span>
                <span style={{ fontSize: 11, background: '#fff', borderRadius: 999, padding: '3px 10px' }}>★ 95% Review</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 110, marginTop: 14 }}>
                {RATING.map((h, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Puan ${i + 1}`}
                    aria-pressed={rate === i}
                    onClick={() => setRate(i)}
                    style={{ flex: 1, height: '100%', border: 0, background: 'rgba(255,255,255,.3)', borderRadius: 999, cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'flex-end', outline: rate === i ? '2px solid #fff' : 'none' }}
                  >
                    <span style={{ width: '100%', height: `${h + 14}%`, borderRadius: 999, background: rate === i ? P : P_DARK }} />
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 6, fontSize: 10, marginTop: 4 }}>
                {RATING.map((_, i) => <span key={i} style={{ flex: 1, textAlign: 'center', fontWeight: rate === i ? 800 : 400 }}>{i + 1}</span>)}
              </div>
            </section>
          </div>

          <section style={CARD} aria-label="Market Share">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0, fontSize: 21 }}>Market Share</h3>
              <span style={{ fontSize: 11, fontWeight: 700, color: OK, background: 'color-mix(in srgb, var(--uxu-success, #10b981) 14%, transparent)', borderRadius: 999, padding: '3px 10px' }}>+18.4% YoY</span>
              <div style={{ flex: 1 }} />
              <span style={{ ...PILL, background: 'var(--uxu-surface-tonal, #eaeef7)' }}>2025 - 2026</span>
              <button type="button" aria-label="Ayarlar" style={{ ...ROUND, background: '#0f0f12', color: '#fff', border: 0 }} onClick={onOpenThemeStudio}><Settings size={15} /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '44px 1fr', gap: 8, marginTop: 16 }}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: 10, color: MUTED, height: 260, textAlign: 'right' }}>
                {['$250k', '$200k', '$150k', '$100k', '$50k', '$0k'].map((l) => <span key={l}>{l}</span>)}
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 290 }}>
                {QUARTERS.map((x, i) => {
                  const on = qi === i;
                  return (
                    <button
                      key={x.q}
                      type="button"
                      aria-pressed={on}
                      aria-label={`${x.q} ${x.delta}`}
                      onClick={() => setQi(i)}
                      onMouseEnter={() => setQi(i)}
                      style={{ flex: 1, border: 0, background: 'none', padding: 0, cursor: 'pointer', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}
                    >
                      {on && <span style={{ background: 'var(--uxu-bg-elevated,#fff)', border: `1px solid ${LINE}`, borderRadius: 10, padding: '3px 10px', fontSize: 10, marginBottom: 6, boxShadow: '0 4px 12px rgba(0,0,0,.12)' }}>Total Revenue<br /><b style={{ fontSize: 12 }}>{x.total}</b></span>}
                      <span style={{ width: '100%', height: `${(x.v / 300) * 100 * 0.88}%`, borderRadius: 14, position: 'relative', background: on ? P : 'repeating-linear-gradient(135deg, var(--uxu-surface-tonal-high, #dfe5f2) 0 5px, var(--uxu-surface-tonal, #eaeef7) 5px 10px)' }}>
                        <span style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', fontSize: 10, fontWeight: 800, color: '#fff', background: x.up ? OK : BAD, borderRadius: 7, padding: '2px 6px', whiteSpace: 'nowrap' }}>{x.up ? '↗' : '↘'} {x.delta}</span>
                      </span>
                      <span style={{ fontSize: 10.5, marginTop: 8, padding: '2px 8px', borderRadius: 8, fontWeight: on ? 800 : 400, background: on ? P_SOFT : 'transparent', color: on ? P : MUTED }}>{x.q}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <div className="adlume-platform-grid">
            <section style={{ ...CARD, padding: 0, overflowX: 'auto' }} aria-label="Platforms">
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ color: MUTED, textAlign: 'left' }}>
                    {['Platform', 'Sell Product', 'Total', 'Status'].map((h) => <th key={h} style={{ padding: '12px 10px', fontWeight: 500, whiteSpace: 'nowrap' }}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {PLATFORMS.map((r) => (
                    <tr key={r.name} style={{ borderTop: `1px solid ${LINE}` }}>
                      <td style={{ padding: '11px 10px', fontWeight: 700, whiteSpace: 'nowrap' }}>
                        <span style={{ display: 'inline-flex', width: 22, height: 22, borderRadius: '50%', background: P_SOFT, color: P, alignItems: 'center', justifyContent: 'center', fontSize: 11, marginRight: 8 }}>{r.k}</span>
                        {r.name}
                      </td>
                      <td style={{ padding: '11px 10px', whiteSpace: 'nowrap' }}>{r.prod} Prod.</td>
                      <td style={{ padding: '11px 10px', whiteSpace: 'nowrap' }}>{r.total}</td>
                      <td style={{ padding: '11px 10px' }}>
                        <span style={{ fontSize: 11, fontWeight: 700, borderRadius: 999, padding: '3px 10px', whiteSpace: 'nowrap', color: r.up ? OK : BAD, background: `color-mix(in srgb, ${r.up ? OK : BAD} 14%, transparent)` }}>{r.up ? '↗ Growing' : '↘ Decrease'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section style={{ ...CARD, background: '#111114', color: '#fff', border: 0, display: 'flex', flexDirection: 'column', gap: 10 }} aria-label="Q4 Playbook">
              <div style={{ fontSize: 10.5, opacity: 0.6 }}>Q4 Playbook</div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: 1.2 }}>Marketing<br />Strategy</div>
              <div style={{ border: '1px solid rgba(255,255,255,.14)', borderRadius: 14, padding: 10, fontSize: 10.5 }}>
                3 Active Campaigns
                <div style={{ color: A, fontWeight: 800, fontSize: 15 }}>4.2x ROAS</div>
              </div>
              <div style={{ flex: 1 }} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ width: 34, height: 4, borderRadius: 4, background: A }} />
                <button type="button" aria-label="Aç" onClick={() => toast('Playbook açıldı')} style={{ ...ROUND, background: '#fff', color: '#111', border: 0, width: 40, height: 40 }}><ArrowUpRight size={18} /></button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdlumeGLDemo;
