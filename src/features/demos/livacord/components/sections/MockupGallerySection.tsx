import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { Button } from '../../../../../components/primitives';
import type { MockupSlide, ThemeMode, UiCopy } from '../../types';
import { resolveThemedMockup } from '../../resolveThemedMockup';
import { LightboxModal } from '../../components/common/LightboxModal';
import { SectionHeader } from '../../components/common/SectionHeader';

interface MockupGallerySectionProps {
  ui: UiCopy;
  theme: ThemeMode;
  slides: readonly MockupSlide[];
}

export function MockupGallerySection({ ui, theme, slides }: MockupGallerySectionProps) {
  const [selectedId, setSelectedId] = useState<string>(slides[0]?.id ?? '');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeSlide = slides.find((slide) => slide.id === selectedId) ?? slides[0];
  if (!activeSlide) return null;

  const themedSrc = resolveThemedMockup(activeSlide.imageSrc, theme);

  return (
    <section id="mockups" className="section">
      <div className="container">
        <SectionHeader
          badge={ui.galleryHeading.badge}
          tone="magenta"
          title={ui.galleryHeading.title}
          highlight={ui.galleryHeading.highlight}
          subtitle={ui.galleryHeading.subtitle}
        />

        <div className="gallery-tabs" role="tablist" aria-label={ui.galleryHeading.title}>
          {slides.map((slide) => (
            <Button
              key={slide.id}
              role="tab"
              aria-selected={slide.id === activeSlide.id}
              variant={slide.id === activeSlide.id ? 'filled' : 'glass'}
              size="sm"
              pill
              onClick={() => setSelectedId(slide.id)}
            >
              <span style={{ opacity: 0.72, marginRight: 5 }}>{slide.number}</span>
              {slide.title.split('—')[0].trim()}
            </Button>
          ))}
        </div>

        <div className="glass-card gallery-stage">
          <div className="gallery-stage-head">
            <div>
              <h3 style={{ margin: 0, fontSize: 19 }}>{activeSlide.title}</h3>
              <p style={{ margin: '6px 0 0', fontSize: 14, color: 'var(--lc-text-secondary)' }}>
                {activeSlide.description}
              </p>
            </div>

            <Button
              variant="glass"
              size="sm"
              pill
              leadingIcon={<Maximize2 size={14} />}
              onClick={() => setLightboxOpen(true)}
            >
              {ui.galleryFullscreen}
            </Button>
          </div>

          <div
            className="gallery-img-wrap"
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') setLightboxOpen(true);
            }}
          >
            <img
              src={themedSrc}
              alt={activeSlide.title}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>

      <LightboxModal
        isOpen={lightboxOpen}
        title={activeSlide.title}
        imageSrc={themedSrc}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
