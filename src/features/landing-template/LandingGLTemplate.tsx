import React from 'react';
import { ArrowRight, Check, Moon, Sparkles, Sun } from 'lucide-react';
import { UXILogo } from '../../components/brand/UXILogo';
import { Badge } from '../../components/primitives/Badge/Badge';
import { Button } from '../../components/primitives/Button/Button';
import { Card } from '../../components/composites/Card/Card';
import { Accordion } from '../../components/composites/Accordion/Accordion';
import { useOptionalTheme } from '../../providers/ThemeProvider';
import {
  DEFAULT_LANDING_FAQ,
  DEFAULT_LANDING_FEATURES,
  DEFAULT_LANDING_HERO,
  DEFAULT_LANDING_METRICS,
  DEFAULT_LANDING_NAV_LINKS,
  DEFAULT_LANDING_PRICING,
} from './LandingGLTemplate.defaults';
import type { LandingGLTemplateProps } from './LandingGLTemplate.types';
import './LandingGLTemplate.css';

/**
 * Modular, zero-WebGL-overhead Landing Page template for `truncgil-uxigl`.
 * Works with `--profile=landing` without installing `sheetgl`, `filemangl`, or `@ui-sdk/*`.
 */
export function LandingGLTemplate({
  brandName = 'uxiGL',
  brandTagline = 'Design System',
  logo,
  navLinks = DEFAULT_LANDING_NAV_LINKS,
  showThemeToggle = true,
  hero,
  metrics = DEFAULT_LANDING_METRICS,
  featuresTitle = 'Neden Modüler Mimari?',
  featuresSubtitle = 'Yalnızca kullandığınız katmanları dahil ederek en yüksek açılış performansını koruyun.',
  features = DEFAULT_LANDING_FEATURES,
  pricingTitle = 'Şeffaf ve Ölçeklenebilir Planlar',
  pricingSubtitle = 'İhtiyacınız arttıkça ek modülleri tek komutla ekleyin.',
  pricingTiers = DEFAULT_LANDING_PRICING,
  faqTitle = 'Sıkça Sorulan Sorular',
  faqItems = DEFAULT_LANDING_FAQ,
  ctaTitle = 'Dakikalar İçinde Üretime Hazır',
  ctaSubtitle = 'Projenize yalnızca ihtiyacınız olan uxiGL profilini kurun ve hemen geliştirin.',
  ctaButtonLabel = 'Kurulumu Başlat',
  onFinalCta,
  footerNote = '© uxiGL — Modular Liquid Glass & Dynamic Tonal Design System',
  className = '',
}: LandingGLTemplateProps) {
  const theme = useOptionalTheme();
  const isDark = theme ? theme.resolvedMode === 'dark' : true;
  const mergedHero = { ...DEFAULT_LANDING_HERO, ...hero };

  const handleToggleMode = () => {
    if (!theme) return;
    theme.setMode(isDark ? 'light' : 'dark');
  };

  return (
    <div className={`uxigl-landing ${className}`.trim()}>
      <header className="uxigl-landing__nav">
        <div className="uxigl-landing__container uxigl-landing__nav-inner">
          <a href="#top" className="uxigl-landing__brand">
            {logo ?? <UXILogo size={30} />}
            <div>
              <div className="uxigl-landing__brand-name">{brandName}</div>
              {brandTagline && <div className="uxigl-landing__brand-tag">{brandTagline}</div>}
            </div>
          </a>

          {navLinks.length > 0 && (
            <nav className="uxigl-landing__nav-links" aria-label="Ana gezinme">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="uxigl-landing__nav-link">
                  {link.label}
                </a>
              ))}
            </nav>
          )}

          <div className="uxigl-landing__nav-actions">
            {showThemeToggle && theme && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleToggleMode}
                aria-label={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
              >
                {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
              </Button>
            )}
            <Button variant="filled" size="sm" onClick={mergedHero.onPrimaryCta}>
              {mergedHero.primaryCtaLabel}
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="uxigl-landing__hero">
          <div className="uxigl-landing__container uxigl-landing__hero-inner">
            {mergedHero.eyebrow && (
              <Badge variant="tonal" tone="info">
                <Sparkles size={13} aria-hidden="true" style={{ marginRight: 6 }} />
                {mergedHero.eyebrow}
              </Badge>
            )}
            <h1 className="uxigl-landing__hero-title">{mergedHero.title}</h1>
            <p className="uxigl-landing__hero-subtitle">{mergedHero.subtitle}</p>
            <div className="uxigl-landing__hero-actions">
              <Button variant="filled" size="lg" onClick={mergedHero.onPrimaryCta}>
                {mergedHero.primaryCtaLabel}
                <ArrowRight size={16} aria-hidden="true" style={{ marginLeft: 8 }} />
              </Button>
              {mergedHero.secondaryCtaLabel && (
                <Button variant="tonal" size="lg" onClick={mergedHero.onSecondaryCta}>
                  {mergedHero.secondaryCtaLabel}
                </Button>
              )}
            </div>

            {mergedHero.mediaSlot && (
              <div className="uxigl-landing__hero-media">{mergedHero.mediaSlot}</div>
            )}

            {metrics.length > 0 && (
              <div className="uxigl-landing__metrics" aria-label="Öne çıkan metrikler">
                {metrics.map((metric) => (
                  <div key={metric.label} className="uxigl-landing__metric-card">
                    <div className="uxigl-landing__metric-value">{metric.value}</div>
                    <div className="uxigl-landing__metric-label">{metric.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {features.length > 0 && (
          <section id="features" className="uxigl-landing__section">
            <div className="uxigl-landing__container">
              <div className="uxigl-landing__section-header">
                <h2 className="uxigl-landing__section-title">{featuresTitle}</h2>
                <p className="uxigl-landing__section-subtitle">{featuresSubtitle}</p>
              </div>
              <div className="uxigl-landing__grid-3">
                {features.map((item) => (
                  <Card key={item.id} variant="glass" title={item.title}>
                    {item.badge && (
                      <div style={{ marginBottom: 10 }}>
                        <Badge variant="tonal" tone="info">{item.badge}</Badge>
                      </div>
                    )}
                    {item.icon && <div style={{ marginBottom: 10 }}>{item.icon}</div>}
                    <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--uxu-text-secondary)' }}>
                      {item.description}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {pricingTiers.length > 0 && (
          <section id="pricing" className="uxigl-landing__section">
            <div className="uxigl-landing__container">
              <div className="uxigl-landing__section-header">
                <h2 className="uxigl-landing__section-title">{pricingTitle}</h2>
                <p className="uxigl-landing__section-subtitle">{pricingSubtitle}</p>
              </div>
              <div className="uxigl-landing__grid-3">
                {pricingTiers.map((tier) => (
                  <Card
                    key={tier.id}
                    variant={tier.highlighted ? 'elevated' : 'glass'}
                    title={tier.name}
                  >
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--uxu-text-secondary)' }}>
                      {tier.description}
                    </p>
                    <div className="uxigl-landing__pricing-price">
                      <span className="uxigl-landing__pricing-amount">{tier.price}</span>
                      {tier.period && (
                        <span style={{ fontSize: '0.85rem', color: 'var(--uxu-text-secondary)' }}>
                          {tier.period}
                        </span>
                      )}
                    </div>
                    <ul className="uxigl-landing__pricing-list">
                      {tier.features.map((feat) => (
                        <li key={feat} className="uxigl-landing__pricing-item">
                          <Check size={15} aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={tier.highlighted ? 'filled' : 'tonal'}
                      onClick={tier.onSelect}
                      style={{ width: '100%' }}
                    >
                      {tier.ctaLabel}
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {faqItems.length > 0 && (
          <section id="faq" className="uxigl-landing__section">
            <div className="uxigl-landing__container" style={{ maxWidth: 820 }}>
              <div className="uxigl-landing__section-header">
                <h2 className="uxigl-landing__section-title">{faqTitle}</h2>
              </div>
              <Accordion
                items={faqItems.map((item) => ({
                  id: item.id,
                  title: item.question,
                  content: item.answer,
                }))}
              />
            </div>
          </section>
        )}

        <section className="uxigl-landing__section">
          <div className="uxigl-landing__container">
            <div className="uxigl-landing__cta-box">
              <h2 className="uxigl-landing__section-title">{ctaTitle}</h2>
              <p className="uxigl-landing__section-subtitle" style={{ marginTop: 0 }}>
                {ctaSubtitle}
              </p>
              <Button variant="filled" size="lg" onClick={onFinalCta ?? mergedHero.onPrimaryCta}>
                {ctaButtonLabel}
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="uxigl-landing__footer">
        <div className="uxigl-landing__container">{footerNote}</div>
      </footer>
    </div>
  );
}
