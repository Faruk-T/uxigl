import React from 'react';
import { Angry, Frown, Meh, Smile, SmilePlus } from 'lucide-react';
import type { VerdantMoodId, VerdantMoodOption } from './verdantTypes';

export interface VerdantGreetingBannerProps {
  firstName: string;
  moods: readonly VerdantMoodOption[];
  selectedMood: VerdantMoodId;
  onSelectMood: (mood: VerdantMoodId) => void;
}

const MOOD_ICONS: Record<VerdantMoodId, React.ComponentType<{ size?: number }>> = {
  great: SmilePlus,
  good: Smile,
  okay: Meh,
  low: Frown,
  rough: Angry,
};

export const VerdantGreetingBanner: React.FC<VerdantGreetingBannerProps> = ({
  firstName,
  moods,
  selectedMood,
  onSelectMood,
}) => {
  const activeOption = moods.find((m) => m.id === selectedMood) ?? moods[0];

  return (
    <section className="vg-hero" aria-label="Daily check-in">
      <svg className="vg-hero-art" viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g stroke="rgba(181,233,82,0.35)" strokeWidth="1.4" fill="none">
          <path d="M360 150 Q355 90 342 42" />
          <path d="M405 150 Q412 85 426 24" />
          <path d="M448 150 Q442 98 430 62" />
          <path d="M518 150 Q522 104 532 68" />
        </g>
        <g fill="rgba(155,214,68,0.52)">
          <circle cx="342" cy="40" r="14" fill="rgba(155,214,68,0.18)" />
          <circle cx="337" cy="36" r="2.2" />
          <circle cx="345" cy="34" r="2" />
          <circle cx="349" cy="42" r="2.2" />
          <circle cx="339" cy="45" r="2" />
          <circle cx="426" cy="22" r="18" fill="rgba(155,214,68,0.16)" />
          <circle cx="419" cy="18" r="2.5" />
          <circle cx="428" cy="15" r="2.2" />
          <circle cx="435" cy="23" r="2.4" />
          <circle cx="423" cy="28" r="2.2" />
          <circle cx="430" cy="60" r="11" fill="rgba(155,214,68,0.14)" />
          <circle cx="532" cy="68" r="12" fill="rgba(155,214,68,0.14)" />
        </g>
      </svg>

      <div className="vg-hero-copy">
        <h1 className="vg-hero-title">Good morning, {firstName}</h1>
        <p className="vg-hero-subtitle">{activeOption.subtitle}</p>
      </div>

      <div className="vg-mood-row" role="group" aria-label="How are you feeling today?">
        {moods.map((mood) => {
          const Icon = MOOD_ICONS[mood.id];
          const isActive = mood.id === selectedMood;
          return (
            <button
              key={mood.id}
              type="button"
              className={`vg-mood-btn${isActive ? ' is-active' : ''}`}
              aria-label={mood.label}
              aria-pressed={isActive}
              onClick={() => onSelectMood(mood.id)}
            >
              <Icon size={17} />
              {isActive && <span>{mood.label}</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
};
