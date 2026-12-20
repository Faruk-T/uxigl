import React, { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, Moon, Sun, Terminal } from 'lucide-react';
import { Badge, Button } from '../../../../components/primitives';
import { Card } from '../../../../components/composites';
import { useOptionalTheme } from '../../../../providers/ThemeProvider';
import { buildDemoCategories } from '../../../landing/DemoCollectionData';
import type { DemoCategoryId } from '../../../landing/DemoCollectionTypes';
import { DocsCodeBox } from '../../components/DocsCodeBox';
import {
  buildDesignInstallCatalog,
  buildDesignInstallCommand,
  buildDesignUsageSnippet,
  type PackageManagerId,
} from './designInstallCatalog';
import './DesignInstallCarousel.css';

const PACKAGE_MANAGERS: PackageManagerId[] = ['npm', 'pnpm', 'yarn', 'bun'];

export interface DesignInstallCarouselProps {
  isTR: boolean;
}

export const DesignInstallCarousel: React.FC<DesignInstallCarouselProps> = ({ isTR }) => {
  const theme = useOptionalTheme();
  const isDark = theme ? theme.resolvedMode === 'dark' : true;
  const trackRef = useRef<HTMLDivElement | null>(null);

  const categories = useMemo(() => buildDemoCategories(isTR), [isTR]);
  const catalog = useMemo(() => buildDesignInstallCatalog(isTR), [isTR]);

  const [activeCategory, setActiveCategory] = useState<DemoCategoryId>('all');
  const [selectedId, setSelectedId] = useState<string>('livacord');
  const [pm, setPm] = useState<PackageManagerId>('npm');

  const filteredEntries = useMemo(() => {
    if (activeCategory === 'all') return catalog;
    return catalog.filter((entry) => entry.item.category === activeCategory);
  }, [catalog, activeCategory]);

  const selectedEntry = useMemo(() => {
    return (
      filteredEntries.find((e) => e.item.id === selectedId) ??
      filteredEntries[0] ??
      catalog[0]
    );
  }, [filteredEntries, selectedId, catalog]);

  const installCommand = useMemo(
    () => buildDesignInstallCommand(selectedEntry, pm, isTR),
    [selectedEntry, pm, isTR],
  );
  const usageSnippet = useMemo(
    () => buildDesignUsageSnippet(selectedEntry),
    [selectedEntry],
  );

  const handleScrollTrack = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 460, behavior: 'smooth' });
  };

  return (
    <Card
      id="doc-sec-design-installer"
      variant="glass"
      title={
        isTR
          ? 'Tasarıma Göre Parametreli Kurulum Seçici'
          : 'Design-Driven Parameterized Install Picker'
      }
      subtitle={
        isTR
          ? 'Ana sayfadaki 17 tasarımdan birini seçin — Light/Dark önizlemesini görün ve anında özel kurulum komutunu kopyalayın'
          : 'Pick any of the 17 showcase designs — inspect its live Light/Dark preview and copy its tailored install command'
      }
      headerIcon={<Layers size={19} />}
    >
      <div className="uxu-design-installer">
        <div className="uxu-design-installer__toolbar">
          <div
            className="uxu-design-installer__cats"
            role="tablist"
            aria-label={isTR ? 'Tasarım kategorileri' : 'Design categories'}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`uxu-design-installer__cat-btn${activeCategory === cat.id ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="uxu-design-installer__arrows">
            <Badge variant="tonal" tone="info">
              {isDark ? <Moon size={12} aria-hidden="true" /> : <Sun size={12} aria-hidden="true" />}
              <span style={{ marginLeft: 5 }}>
                {isDark
                  ? isTR
                    ? 'Koyu Önizleme'
                    : 'Dark Preview'
                  : isTR
                  ? 'Açık Önizleme'
                  : 'Light Preview'}
              </span>
            </Badge>
            <Button
              variant="tonal"
              size="xs"
              aria-label={isTR ? 'Önceki tasarımlar' : 'Previous designs'}
              onClick={() => handleScrollTrack(-1)}
            >
              <ChevronLeft size={14} aria-hidden="true" />
            </Button>
            <Button
              variant="tonal"
              size="xs"
              aria-label={isTR ? 'Sonraki tasarımlar' : 'Next designs'}
              onClick={() => handleScrollTrack(1)}
            >
              <ChevronRight size={14} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="uxu-design-installer__track"
          role="listbox"
          aria-label={isTR ? 'Kurulabilir tasarımlar karuseli' : 'Installable designs carousel'}
        >
          {filteredEntries.map((entry) => {
            const isSelected = entry.item.id === selectedEntry.item.id;
            const imgSrc = isDark ? entry.item.darkImageSrc : entry.item.lightImageSrc;
            const previewBg = isDark ? entry.item.previewBgDark : entry.item.previewBgLight;

            return (
              <button
                key={entry.item.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`uxu-design-installer__card${isSelected ? ' is-selected' : ''}`}
                onClick={() => setSelectedId(entry.item.id)}
              >
                <div
                  className="uxu-design-installer__thumb"
                  style={{ backgroundColor: previewBg }}
                >
                  <img
                    src={imgSrc}
                    alt={entry.item.imageAlt}
                    loading="lazy"
                    style={{ objectPosition: entry.item.imagePosition ?? 'top left' }}
                  />
                </div>
                <div className="uxu-design-installer__card-head">
                  <span className="uxu-design-installer__card-title">{entry.item.title}</span>
                  <span className="uxu-design-installer__card-profile">
                    --profile={entry.meta.profile}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="uxu-design-installer__detail">
          <div className="uxu-design-installer__preview-col">
            <div
              className="uxu-design-installer__preview-frame"
              style={{
                backgroundColor: isDark
                  ? selectedEntry.item.previewBgDark
                  : selectedEntry.item.previewBgLight,
              }}
            >
              <img
                src={
                  isDark
                    ? selectedEntry.item.darkImageSrc
                    : selectedEntry.item.lightImageSrc
                }
                alt={`${selectedEntry.item.title} — ${isDark ? 'Dark' : 'Light'} Preview`}
                style={{ objectPosition: selectedEntry.item.imagePosition ?? 'top left' }}
              />
            </div>

            <div className="uxu-design-installer__meta-row">
              <strong style={{ fontSize: '1.02rem' }}>{selectedEntry.item.title}</strong>
              <Badge variant="tonal" tone={selectedEntry.item.badgeTone}>
                {selectedEntry.item.badgeLabel}
              </Badge>
              <Badge variant="tonal" tone="neutral">
                {isTR ? selectedEntry.meta.bundleNoteTr : selectedEntry.meta.bundleNoteEn}
              </Badge>
            </div>
            <p className="uxu-design-installer__desc">{selectedEntry.item.description}</p>
          </div>

          <div className="uxu-design-installer__code-col">
            <div className="uxu-design-installer__pm-row">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.82rem',
                  fontWeight: 700,
                }}
              >
                <Terminal size={14} aria-hidden="true" />
                {isTR ? 'Paket Yöneticisi & CLI Komutu' : 'Package Manager & CLI Command'}
              </span>
              <div
                className="uxu-design-installer__pm-tabs"
                role="tablist"
                aria-label={isTR ? 'Paket yöneticisi seçimi' : 'Package manager selector'}
              >
                {PACKAGE_MANAGERS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={pm === id}
                    className={`uxu-design-installer__pm-btn${pm === id ? ' is-active' : ''}`}
                    onClick={() => setPm(id)}
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>

            <DocsCodeBox
              title={`${selectedEntry.item.title} — ${pm.toUpperCase()} CLI`}
              code={installCommand}
              isTR={isTR}
            />

            <DocsCodeBox
              title={`src/App.tsx (${selectedEntry.meta.subpath})`}
              code={usageSnippet}
              isTR={isTR}
            />
          </div>
        </div>
      </div>
    </Card>
  );
};
