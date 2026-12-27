import React, { useMemo, useState } from 'react';
import { Download, LayoutGrid, List } from 'lucide-react';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './verdantgl/verdant.theme.css';
import './verdantgl/verdant.layout.css';
import './verdantgl/verdant.cards.css';
import './verdantgl/verdant.booking.css';
import {
  VERDANT_GLUCOSE_TODAY,
  VERDANT_HEART_RATE_DATA,
  VERDANT_INITIAL_MEDICATIONS,
  VERDANT_MOODS,
  VERDANT_PATIENT,
  VERDANT_SLEEP_WEEKLY,
} from './verdantgl/verdantData';
import { VerdantSidebar } from './verdantgl/VerdantSidebar';
import { VerdantTopbar } from './verdantgl/VerdantTopbar';
import { VerdantGreetingBanner } from './verdantgl/VerdantGreetingBanner';
import { VerdantHeartRateCard } from './verdantgl/VerdantHeartRateCard';
import { VerdantSleepCard } from './verdantgl/VerdantSleepCard';
import { VerdantGlucoseCard } from './verdantgl/VerdantGlucoseCard';
import { VerdantWeightCard } from './verdantgl/VerdantWeightCard';
import { VerdantMedicationStrip } from './verdantgl/VerdantMedicationStrip';
import { VerdantBookingPanel } from './verdantgl/VerdantBookingPanel';
import type {
  VerdantMedicationItem,
  VerdantMoodId,
  VerdantNavId,
  VerdantPatientProfile,
} from './verdantgl/verdantTypes';

export interface VerdantGLDemoProps {
  /** Optional navigation callback when integrating into a host shell */
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  /** Optional patient profile override */
  patient?: VerdantPatientProfile;
  /** Optional initial medications list */
  initialMedications?: readonly VerdantMedicationItem[];
}

export const VerdantGLDemo: React.FC<VerdantGLDemoProps> = ({
  onNavigate,
  patient = VERDANT_PATIENT,
  initialMedications = VERDANT_INITIAL_MEDICATIONS,
}) => {
  const { resolvedMode, setMode } = useTheme();
  const { notify } = useToast();

  const forcedTheme =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('theme')
      : null;
  const isDark =
    forcedTheme === 'dark'
      ? true
      : forcedTheme === 'light'
      ? false
      : resolvedMode === 'dark';

  const [activeNav, setActiveNav] = useState<VerdantNavId>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMood, setSelectedMood] = useState<VerdantMoodId>('great');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [weightKg, setWeightKg] = useState(68.4);
  const [medications, setMedications] = useState<VerdantMedicationItem[]>([
    ...initialMedications,
  ]);

  const firstName = patient.name.split(' ')[0] ?? patient.name;

  const filteredMedications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return medications;
    const matches = medications.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.schedule.toLowerCase().includes(q),
    );
    return matches.length > 0 ? matches : medications;
  }, [medications, searchQuery]);

  const handleToggleMedication = (id: string) => {
    setMedications((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextTaken = !item.taken;
        return {
          ...item,
          taken: nextTaken,
          statusLabel: nextTaken ? 'Taken just now' : 'Marked due',
        };
      }),
    );
  };

  return (
    <div
      className={`vg-root${isDark ? ' is-dark' : ''}`}
      data-testid="verdantgl-demo-root"
    >
      <div className="vg-shell">
        <VerdantSidebar
          activeNav={activeNav}
          isDark={isDark}
          onSelectNav={(nav) => {
            setActiveNav(nav);
            onNavigate?.('demo-verdantgl', nav);
          }}
          onSetThemeMode={(mode) => setMode(mode)}
        />

        <main className="vg-main">
          <VerdantTopbar
            patient={patient}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onBellClick={() =>
              notify({
                title: 'Lab summary ready',
                description: 'Heart rate and glucose trends synced at 08:40.',
                tone: 'primary',
                durationMs: 2600,
              })
            }
          />

          <VerdantGreetingBanner
            firstName={firstName}
            moods={VERDANT_MOODS}
            selectedMood={selectedMood}
            onSelectMood={setSelectedMood}
          />

          <section aria-label="Recent tests" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="vg-section-head">
              <div className="vg-section-title-group">
                <h2 className="vg-section-title">Recent tests</h2>
                <span className="vg-section-meta">synced {patient.syncedAt}</span>
              </div>

              <div className="vg-section-controls">
                <div className="vg-view-toggle" role="group" aria-label="Tests layout">
                  <button
                    type="button"
                    className={`vg-view-btn${viewMode === 'grid' ? ' is-active' : ''}`}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                    onClick={() => setViewMode('grid')}
                  >
                    <LayoutGrid size={15} />
                  </button>
                  <button
                    type="button"
                    className={`vg-view-btn${viewMode === 'list' ? ' is-active' : ''}`}
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                    onClick={() => setViewMode('list')}
                  >
                    <List size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  className="vg-export-btn"
                  onClick={() =>
                    notify({
                      title: 'Health report exported',
                      description: `${patient.name} · PDF summary prepared.`,
                      tone: 'success',
                      durationMs: 2600,
                    })
                  }
                >
                  <span>Export</span>
                  <Download size={15} strokeWidth={2.2} />
                </button>
              </div>
            </div>

            <div
              className="vg-vitals-grid"
              style={viewMode === 'list' ? { gridTemplateColumns: '1fr' } : undefined}
            >
              <VerdantHeartRateCard data={VERDANT_HEART_RATE_DATA} />
              <VerdantSleepCard data={VERDANT_SLEEP_WEEKLY} />
              <VerdantGlucoseCard data={VERDANT_GLUCOSE_TODAY} />
              <VerdantWeightCard
                weightKg={weightKg}
                onLogWeight={() => {
                  const next = weightKg >= 69.2 ? 67.8 : Number((weightKg + 0.2).toFixed(1));
                  setWeightKg(next);
                  notify({
                    title: 'Weight updated',
                    description: `Logged ${next.toFixed(1)} kg for today.`,
                    tone: 'primary',
                    durationMs: 2200,
                  });
                }}
              />
            </div>
          </section>

          <VerdantMedicationStrip
            items={filteredMedications}
            onToggleTaken={handleToggleMedication}
            onAddMedication={() =>
              notify({
                title: 'New prescription',
                description: 'Add medication dialog is ready to connect.',
                tone: 'info',
                durationMs: 2400,
              })
            }
          />
        </main>

        <VerdantBookingPanel
          clinicName={patient.clinicName}
          onBookVisit={({ doctor, day, time }) =>
            notify({
              title: 'Visit booked',
              description: `${doctor.name} · Dec ${day} at ${time} (${doctor.room})`,
              tone: 'success',
              durationMs: 3200,
            })
          }
        />
      </div>
    </div>
  );
};
