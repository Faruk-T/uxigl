import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  Palette,
  Phone,
  Plus,
  Search,
  Send,
  Settings,
  BarChart3,
  Users,
  Video,
  Rocket,
} from 'lucide-react';
import { useToast } from '../../providers/ToastProvider';

export interface ProjectProGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  onOpenThemeStudio?: () => void;
}

const BRAND = 'var(--uxu-primary, #6c4cf5)';
const BRAND_LIGHT = 'color-mix(in srgb, var(--uxu-primary, #6c4cf5) 72%, #ffffff)';
const GRAD = `linear-gradient(135deg, ${BRAND}, ${BRAND_LIGHT})`;
const DARK_GRAD = 'linear-gradient(160deg, color-mix(in srgb, var(--uxu-primary, #6c4cf5) 42%, #0b0820) 0%, color-mix(in srgb, var(--uxu-primary, #6c4cf5) 26%, #0b0820) 60%, color-mix(in srgb, var(--uxu-primary, #6c4cf5) 18%, #0b0820) 100%)';
const CARD: React.CSSProperties = {
  background: 'var(--uxu-bg-elevated, #fff)',
  border: '1px solid var(--uxu-border-subtle, rgba(15,23,42,.08))',
  borderRadius: 20,
  boxShadow: '0 8px 24px rgba(76, 54, 160, 0.06)',
  padding: 18,
  minWidth: 0,
};
const DARK_CARD: React.CSSProperties = {
  background: DARK_GRAD,
  color: '#fff',
  borderRadius: 20,
  padding: 18,
  boxShadow: '0 12px 30px rgba(0, 0, 0, 0.3)',
  minWidth: 0,
};
const MUTED: React.CSSProperties = { color: 'var(--uxu-text-secondary, #64748b)', fontSize: 12 };
const TITLE: React.CSSProperties = { fontSize: 15, fontWeight: 700, color: 'var(--uxu-text-primary, #0f172a)' };

/** Türkiye bayrağı (resmî oranlar: 3:2, hilal + yıldız). */
export const TurkeyFlag: React.FC<{ size?: number; title?: string }> = ({
  size = 28,
  title = 'Türkiye bayrağı',
}) => {
  // 5 köşeli yıldız: merkez (583,400), bir köşe hilale (sola) bakar
  const star = useMemo(() => {
    const cx = 583.3;
    const cy = 400;
    const pts: string[] = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 100 : 38.2;
      const a = Math.PI + (i * Math.PI) / 5;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(' ');
  }, []);
  return (
    <svg
      role="img"
      aria-label={title}
      data-testid="tr-flag"
      width={size}
      height={(size * 2) / 3}
      viewBox="0 0 1200 800"
      style={{ borderRadius: 3, display: 'block', boxShadow: '0 0 0 1px rgba(0,0,0,.12)' }}
    >
      <title>{title}</title>
      <rect width="1200" height="800" fill="#E30A17" />
      <circle cx="425" cy="400" r="200" fill="#fff" />
      <circle cx="475" cy="400" r="160" fill="#E30A17" />
      <polygon points={star} fill="#fff" />
    </svg>
  );
};

const Sparkline: React.FC<{ color: string; up?: boolean }> = ({ color, up = true }) => (
  <svg width="86" height="34" viewBox="0 0 86 34" aria-hidden="true">
    <path
      d={up ? 'M2 30 C16 28 22 18 36 20 S58 8 84 4' : 'M2 6 C16 8 24 16 38 14 S60 24 84 28'}
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

const Pill: React.FC<{ value: string; down?: boolean }> = ({ value, down }) => (
  <span
    style={{
      fontSize: 11,
      fontWeight: 700,
      color: down ? '#e11d48' : '#16a34a',
      marginLeft: 6,
      whiteSpace: 'nowrap',
    }}
  >
    {down ? '↓' : '↑'} {value}
  </span>
);

const Avatar: React.FC<{ name: string; hue: number; size?: number }> = ({ name, hue, size = 26 }) => (
  <span
    title={name}
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: `hsl(${hue} 70% 55%)`,
      color: '#fff',
      fontSize: size * 0.4,
      fontWeight: 700,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid var(--uxu-bg-elevated, #fff)',
      marginLeft: -6,
    }}
  >
    {name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)}
  </span>
);

const TEAM = [
  ['Ayşe Demir', 12],
  ['Mehmet Kaya', 200],
  ['Elif Şahin', 330],
  ['Can Yıldız', 40],
  ['Zeynep Arslan', 270],
] as const;

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'tasks', label: 'Tasks', icon: ListChecks },
  { id: 'meetings', label: 'Meetings', icon: Calendar },
  { id: 'files', label: 'Files', icon: FileText },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
] as const;

const TOP_TABS = ['Dashboard', 'Projects', 'Clients', 'Tasks', 'Meetings', 'Notes'] as const;
const MONTHS = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DEALS = [145, 165, 230, 128, 165, 188, 176];
const DAYS = ['Mon 11', 'Tue 12', 'Wed 13', 'Thu 14', 'Fri 15', 'Sat 16'];

export const ProjectProGLDemo: React.FC<ProjectProGLDemoProps> = ({ onNavigate, onOpenThemeStudio }) => {
  const { notify } = useToast();
  const [nav, setNav] = useState<string>('dashboard');
  const [tab, setTab] = useState<string>('Dashboard');
  const [day, setDay] = useState(2);
  const [bar, setBar] = useState(2);
  const [joined, setJoined] = useState(false);
  const [query, setQuery] = useState('');

  const toast = (title: string) => notify({ title, tone: 'success' });

  return (
    <div
      data-testid="projectprogl-root"
      className="ppro-shell"
      style={{
        minHeight: '100vh',
        padding: 16,
        background: 'var(--uxu-bg-canvas, #f4f4fb)',
        color: 'var(--uxu-text-primary, #0f172a)',
        fontFamily: 'inherit',
      }}
    >
      <style>{`
        .ppro-shell {
          display: grid;
          grid-template-columns: 216px minmax(0, 1fr);
          gap: 16px;
        }
        .ppro-sidebar {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 16px;
        }
        .ppro-nav-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .ppro-topbar {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        @media (max-width: 900px) {
          .ppro-shell {
            grid-template-columns: minmax(0, 1fr);
            padding: 12px;
            gap: 12px;
          }
          .ppro-sidebar {
            padding: 12px;
          }
          .ppro-nav-list {
            flex-direction: row;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 2px;
          }
          .ppro-nav-list button {
            flex-shrink: 0;
            white-space: nowrap;
          }
          .ppro-upgrade-card,
          .ppro-sidebar-spacer {
            display: none !important;
          }
          .ppro-topbar {
            gap: 8px;
          }
        }
      `}</style>
      {/* SIDEBAR */}
      <aside className="ppro-sidebar" style={CARD}>
        <button
          type="button"
          onClick={() => onNavigate?.('landing')}
          style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'none', border: 0, cursor: 'pointer', padding: '4px 6px 14px', color: 'inherit' }}
          aria-label="ProjectPro ana sayfa"
        >
          <span style={{ width: 34, height: 34, borderRadius: 11, background: GRAD, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <CheckCircle2 size={19} />
          </span>
          <span style={{ fontWeight: 800, fontSize: 17 }}>ProjectPro</span>
        </button>
        <div className="ppro-nav-list">
        {NAV.map(({ id, label, icon: Icon }) => {
          const active = nav === id;
          return (
            <button
              key={id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => setNav(id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, border: 0, cursor: 'pointer',
                fontSize: 13.5, fontWeight: active ? 700 : 500, textAlign: 'left',
                background: active ? 'color-mix(in srgb, var(--uxu-primary, #6c4cf5) 14%, transparent)' : 'transparent',
                color: active ? BRAND : 'var(--uxu-text-secondary, #475569)',
              }}
            >
              <Icon size={17} /> {label}
            </button>
          );
        })}
        </div>
        <div className="ppro-sidebar-spacer" style={{ flex: 1 }} />
        <div className="ppro-upgrade-card" style={{ borderRadius: 16, padding: 14, background: 'color-mix(in srgb, var(--uxu-primary, #6c4cf5) 10%, transparent)' }}>
          <Rocket size={28} color="currentColor" style={{ float: 'right' }} />
          <div style={{ fontWeight: 700, fontSize: 13 }}>Upgrade to Pro</div>
          <div style={{ ...MUTED, margin: '4px 0 10px' }}>Unlock more features for your team.</div>
          <button
            type="button"
            onClick={() => toast('Pro planı yakında!')}
            style={{ border: 0, borderRadius: 10, padding: '7px 12px', fontSize: 12, fontWeight: 700, color: '#fff', background: BRAND, cursor: 'pointer' }}
          >
            Upgrade Plan
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 10 }}>
          <Avatar name="Umit Unc" hue={250} size={34} />
          <div style={{ fontSize: 12.5, fontWeight: 700 }}>
            Ümit Ünç
            <div style={{ ...MUTED, fontSize: 11, fontWeight: 400 }}>Product Manager</div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
        {/* top bar */}
        <header className="ppro-topbar">
          <nav style={{ ...CARD, display: 'flex', gap: 4, padding: 6, borderRadius: 999, overflowX: 'auto' }} aria-label="Üst menü">
            {TOP_TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                aria-pressed={tab === t}
                style={{
                  border: 0, cursor: 'pointer', borderRadius: 999, padding: '8px 16px', fontSize: 13,
                  fontWeight: tab === t ? 700 : 500,
                  background: tab === t ? 'color-mix(in srgb, var(--uxu-primary, #6c4cf5) 14%, transparent)' : 'transparent',
                  color: tab === t ? BRAND : 'var(--uxu-text-secondary, #475569)',
                }}
              >
                {t}
              </button>
            ))}
          </nav>
          <div style={{ flex: 1 }} />
          <button type="button" aria-label="Tema stüdyosu" onClick={onOpenThemeStudio} style={{ ...CARD, padding: 10, borderRadius: 999, cursor: 'pointer', display: 'flex' }}>
            <Palette size={18} />
          </button>
          <button type="button" aria-label="Bildirimler" onClick={() => toast('3 yeni bildirim')} style={{ ...CARD, padding: 10, borderRadius: 999, cursor: 'pointer', display: 'flex' }}>
            <Bell size={18} />
          </button>
        </header>

        {/* search + stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) repeat(3, minmax(210px, 1fr))', gap: 16, overflowX: 'auto' }}>
          <label style={{ ...CARD, display: 'flex', alignItems: 'center', gap: 10, borderRadius: 999, padding: '0 18px', alignSelf: 'center', height: 48 }}>
            <Search size={16} />
            <input
              aria-label="Ara"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, clients, or tasks..."
              style={{ flex: 1, border: 0, outline: 0, background: 'transparent', color: 'inherit', fontSize: 13, minWidth: 0 }}
            />
          </label>
          {[
            { label: 'Total Projects', value: '1,368', delta: '12%', color: BRAND, icon: FolderKanban },
            { label: 'Total Clients', value: '593', delta: '5%', color: '#f43f5e', icon: Users, down: true },
            { label: 'Total Tasks', value: '960', delta: '12%', color: '#f59e0b', icon: ListChecks },
          ].map((s) => (
            <div key={s.label} style={{ ...CARD, display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ width: 38, height: 38, borderRadius: 12, background: `${s.color}22`, color: s.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <s.icon size={18} />
              </span>
              <div style={{ flex: 1 }}>
                <div style={MUTED}>{s.label}</div>
                <div style={{ fontSize: 22, fontWeight: 800 }}>
                  {s.value}
                  <Pill value={s.delta} down={s.down} />
                </div>
              </div>
              <Sparkline color={s.color} up={!s.down} />
            </div>
          ))}
        </div>

        {/* row 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          <section style={CARD} aria-label="Project Overview">
            <div style={TITLE}>Project Overview</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
              <div>
                <div style={MUTED}>Active Projects</div>
                <div style={{ fontSize: 30, fontWeight: 800 }}>368<Pill value="18%" /></div>
                <div style={MUTED}>Second · SLA &lt; 90%</div>
              </div>
              <svg width="120" height="76" viewBox="0 0 120 76" role="img" aria-label="74% On Track">
                <path d="M10 66 A50 50 0 0 1 110 66" fill="none" stroke="var(--uxu-surface-tonal, #eaeef7)" strokeWidth="12" strokeLinecap="round" />
                <path d="M10 66 A50 50 0 0 1 99 35" fill="none" stroke="var(--uxu-primary, #6c4cf5)" strokeWidth="12" strokeLinecap="round" />
                <text x="60" y="52" textAnchor="middle" fontSize="20" fontWeight="800" fill="currentColor">74%</text>
                <text x="60" y="68" textAnchor="middle" fontSize="9" fill="#64748b">On Track</text>
              </svg>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: 14, paddingLeft: 6 }}>
              {TEAM.map(([n, h]) => <Avatar key={n} name={n} hue={h} />)}
              <span style={{ ...MUTED, marginLeft: 8 }}>+10</span>
              <div style={{ flex: 1 }} />
              <button type="button" onClick={() => toast('Yeni mesaj oluşturuldu')} style={{ display: 'inline-flex', gap: 6, alignItems: 'center', whiteSpace: 'nowrap', border: 0, borderRadius: 999, padding: '8px 14px', fontSize: 12, cursor: 'pointer', background: 'var(--uxu-surface-tonal, #eaeef7)', color: 'inherit' }}>
                <Send size={13} /> New message
              </button>
            </div>
          </section>

          <section style={DARK_CARD} aria-label="Active Projects">
            <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.85, fontSize: 12 }}>
              Active Projects <ArrowUpRight size={16} />
            </div>
            <div style={{ fontWeight: 700, marginTop: 4 }}>Manage Projects</div>
            <div style={{ fontSize: 34, fontWeight: 800, marginTop: 8 }}>127 <span style={{ fontSize: 11, background: '#16a34a', borderRadius: 8, padding: '2px 7px', verticalAlign: 'middle' }}>↑ 14%</span></div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Avg. completion time · 1 month</div>
            <button
              type="button"
              onClick={() => toast('Yeni proje oluşturuluyor…')}
              style={{ marginTop: 18, width: '100%', border: 0, borderRadius: 999, padding: '12px', color: '#fff', fontWeight: 700, background: GRAD, cursor: 'pointer', display: 'inline-flex', gap: 8, justifyContent: 'center', alignItems: 'center' }}
            >
              <Plus size={16} /> Create New Project
            </button>
          </section>

          <section style={CARD} aria-label="Meeting Notes">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div style={TITLE}>Meeting<br />Notes</div>
              <button type="button" aria-label="Not ekle" onClick={() => toast('Not eklendi')} style={{ width: 30, height: 30, borderRadius: '50%', border: '1px solid var(--uxu-border-subtle)', background: 'transparent', cursor: 'pointer', color: 'inherit' }}><Plus size={14} /></button>
            </div>
            <div style={{ marginTop: 12, borderRadius: 14, background: 'var(--uxu-surface-tonal, #eaeef7)', padding: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: BRAND }}>● Pinned Note · 1/4</div>
              <div style={{ ...MUTED, marginTop: 8 }}>2h ago</div>
              <div style={{ fontWeight: 700, fontSize: 13.5, margin: '2px 0 8px' }}>Brainstorming for Product Development</div>
              <span style={{ fontSize: 11, padding: '3px 9px', borderRadius: 8, background: 'color-mix(in srgb, var(--uxu-primary, #6c4cf5) 14%, transparent)', color: BRAND }}># Product</span>
            </div>
          </section>

          <section style={CARD} aria-label="Most Clients by Country">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div style={TITLE}>Most Clients by Country</div>
              <ArrowUpRight size={16} />
            </div>
            <div style={MUTED}>88 active clients · 14 countries</div>
            <div style={{ position: 'relative', height: 96, margin: '10px 0' }}>
              <svg viewBox="0 0 200 96" width="100%" height="100%" aria-hidden="true">
                {Array.from({ length: 12 * 26 }, (_, i) => {
                  const x = (i % 26) * 7.4 + 6;
                  const y = Math.floor(i / 26) * 7.4 + 8;
                  const land =
                    (x < 70 && y > 14 && y < 55 && (x - 40) ** 2 / 900 + (y - 34) ** 2 / 400 < 1) ||
                    (x > 70 && x < 150 && y > 14 && y < 60 && (x - 108) ** 2 / 1600 + (y - 34) ** 2 / 500 < 1) ||
                    (x > 48 && x < 72 && y > 54 && y < 90 && (x - 58) ** 2 / 150 + (y - 70) ** 2 / 250 < 1) ||
                    (x > 150 && y > 60 && y < 88 && (x - 168) ** 2 / 300 + (y - 74) ** 2 / 90 < 1);
                  return <circle key={i} cx={x} cy={y} r="1.5" fill={land ? 'color-mix(in srgb, var(--uxu-primary, #6c4cf5) 28%, var(--uxu-surface-tonal, #eaeef7))' : 'transparent'} />;
                })}
                <circle cx="112" cy="30" r="4" fill="#e30a17" stroke="#fff" strokeWidth="1.5" />
              </svg>
              <div style={{ position: 'absolute', left: '44%', top: -2, background: '#0f172a', color: '#fff', borderRadius: 8, padding: '3px 8px', fontSize: 11, display: 'flex', gap: 5, alignItems: 'center' }}>
                <TurkeyFlag size={16} /> Top #1
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderRadius: 14, padding: 10, background: 'var(--uxu-surface-tonal, #eaeef7)' }}>
              <TurkeyFlag size={32} />
              <div style={{ fontSize: 22, fontWeight: 800 }}>48</div>
              <div style={{ ...MUTED, lineHeight: 1.2 }}>Türkiye</div>
              <div style={{ flex: 1 }} />
              <span style={{ fontWeight: 800, color: '#16a34a' }}>54%</span>
            </div>
          </section>
        </div>

        {/* row 3 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          <section style={CARD} aria-label="Project Deals">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={TITLE}>Project Deals</div><Pill value="18%" />
              <div style={{ flex: 1 }} />
              <span style={{ ...MUTED, border: '1px solid var(--uxu-border-subtle)', borderRadius: 10, padding: '4px 10px' }}>Last 7 months</span>
              <button type="button" aria-label="İndir" onClick={() => toast('Rapor indiriliyor')} style={{ background: 'none', border: 0, cursor: 'pointer', color: 'inherit' }}><Download size={16} /></button>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 190, marginTop: 14 }}>
              {DEALS.map((v, i) => (
                <button
                  key={MONTHS[i]}
                  type="button"
                  onMouseEnter={() => setBar(i)}
                  onFocus={() => setBar(i)}
                  onClick={() => setBar(i)}
                  aria-label={`${MONTHS[i]}: ${v}`}
                  style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%', border: 0, background: 'none', cursor: 'pointer', padding: 0, color: 'inherit' }}
                >
                  {bar === i && <span style={{ background: '#0f172a', color: '#fff', borderRadius: 6, fontSize: 11, padding: '2px 7px', marginBottom: 4 }}>{v}</span>}
                  <span style={{ width: '100%', height: `${(v / 250) * 100}%`, borderRadius: 10, background: bar === i ? `linear-gradient(180deg, ${BRAND_LIGHT}, ${BRAND})` : 'color-mix(in srgb, var(--uxu-primary, #6c4cf5) 18%, transparent)' }} />
                  <span style={{ ...MUTED, marginTop: 6, fontWeight: bar === i ? 800 : 400 }}>{MONTHS[i]}</span>
                </button>
              ))}
            </div>
          </section>

          <section style={CARD} aria-label="Meeting Schedule">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={TITLE}>Meeting Schedule</div>
              <span style={{ fontSize: 11, background: '#fde7d3', color: '#c2410c', borderRadius: 999, padding: '2px 9px', fontWeight: 700 }}>3 Today</span>
            </div>
            <div style={{ display: 'flex', gap: 2, margin: '12px 0', flexWrap: 'wrap' }}>
              {DAYS.map((d, i) => (
                <button key={d} type="button" onClick={() => setDay(i)} aria-pressed={day === i} style={{ border: 0, cursor: 'pointer', borderRadius: 10, padding: '6px 10px', fontSize: 12, whiteSpace: 'nowrap', fontWeight: day === i ? 700 : 500, background: day === i ? BRAND : 'transparent', color: day === i ? '#fff' : 'var(--uxu-text-secondary, #475569)' }}>{d}</button>
              ))}
            </div>
            {['9 AM', '12 PM', '5 PM'].map((t, r) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderTop: '1px solid var(--uxu-border-subtle)' }}>
                <span style={{ ...MUTED, width: 42 }}>{t}</span>
                {TEAM.slice(r % 2, (r % 2) + 3).map(([n, h]) => <Avatar key={n} name={n} hue={h} size={28} />)}
                <span style={{ marginLeft: 10, color: BRAND }}>{r === 0 ? <Phone size={15} /> : <Video size={15} />}</span>
              </div>
            ))}
          </section>

          <section style={DARK_CARD} aria-label="Upcoming Meeting">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span>Upcoming Meeting</span><span style={{ opacity: 0.7 }}>View All →</span>
            </div>
            <div style={{ fontWeight: 700, margin: '14px 0 6px' }}>Product Design Review Meeting</div>
            <div style={{ fontSize: 12, opacity: 0.75 }}>Today, 10:00 AM – 11:00 AM</div>
            <div style={{ display: 'flex', alignItems: 'center', margin: '14px 6px' }}>
              {TEAM.slice(0, 3).map(([n, h]) => <Avatar key={n} name={n} hue={h} />)}
              <span style={{ fontSize: 12, opacity: 0.75, marginLeft: 8 }}>+3 participants</span>
            </div>
            <button
              type="button"
              onClick={() => { setJoined(true); toast('Toplantıya katıldınız'); }}
              style={{ width: '100%', border: 0, borderRadius: 999, padding: 12, fontWeight: 700, color: '#fff', cursor: 'pointer', background: joined ? '#16a34a' : GRAD, display: 'inline-flex', gap: 8, justifyContent: 'center', alignItems: 'center' }}
            >
              <Video size={16} /> {joined ? 'Joined' : 'Join Meeting'}
            </button>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ProjectProGLDemo;
