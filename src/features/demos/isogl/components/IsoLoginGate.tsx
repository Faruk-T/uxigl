import React, { useId, useState } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Fingerprint,
  Gauge,
  Layers,
  Lock,
  Mail,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassCheckbox,
  GlassInput,
  GlassTabs,
} from '../../../../components/liquid-glass';
import type { QualityMode } from '../../osgl/types';
import type { IsoBlueprint, IsoBrandLogoConfig } from '../domain/types';
import { getSpriteUrl } from '../engine/IsoTextureLoader';
import {
  ISO_GLASS_CONTROL_OPTICS,
  IsoGlassCapsuleLayer,
} from './IsoGlassPrimitives';

export interface IsoLoginGateProps {
  blueprints?: readonly IsoBlueprint[];
  activeBlueprint?: IsoBlueprint;
  brandLogo?: IsoBrandLogoConfig;
  isDark?: boolean;
  isWebGL?: boolean;
  qualityMode?: QualityMode;
  onChangeQualityMode?: (mode: QualityMode) => void;
  onSelectBlueprint?: (id: string) => void;
  onToggleTheme?: () => void;
  onEnter: () => void;
}

/**
 * ============================================================================
 * IsoGL — ISOMETRIC 3D LOGIN PAGE (Quality Liquid Glass & Performance Modes)
 * ============================================================================
 */
export const IsoLoginGate: React.FC<IsoLoginGateProps> = ({
  blueprints = [],
  activeBlueprint,
  brandLogo,
  isDark = false,
  isWebGL = true,
  qualityMode = 'quality',
  onChangeQualityMode,
  onSelectBlueprint,
  onToggleTheme,
  onEnter,
}) => {
  const emailId = useId();
  const passwordId = useId();
  const [email, setEmail] = useState('admin@uxigl.io');
  const [password, setPassword] = useState('uxigl-isometric-2026');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isQuality = qualityMode === 'quality';
  const themeName = isDark ? 'dark' : 'light';
  const brandName = brandLogo?.name ?? 'uxiGL';
  const brandSubtitle = brandLogo?.subtitle ?? '';
  const logoSrc =
    brandLogo?.src ?? getSpriteUrl(brandLogo?.spriteKey ?? 'iso-uxigl-logo');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Lütfen e-posta ve parola alanlarını doldurun.');
      return;
    }
    setError(null);
    onEnter();
  };

  return (
    <div className="iso-login-backdrop" data-testid="isogl-login-gate">
      <div
        className="iso-login-card iso-glass-capsule"
        data-glass-host={isQuality ? '' : undefined}
        role="dialog"
        aria-label="uxiGL İzometrik Giriş"
      >
        {isQuality && <IsoGlassCapsuleLayer />}
        <div className="iso-login-visual">
          <div className="iso-login-iso-grid" aria-hidden="true" />

          <div className="iso-login-pedestal">
            <div className="iso-login-pedestal-ring" aria-hidden="true" />
            <img
              className="iso-login-logo-img"
              src={logoSrc}
              alt={`${brandName} 3D İzometrik Logo`}
              width={304}
              height={304}
              data-testid="isogl-3d-logo"
            />
          </div>

          <div className="iso-login-brand">
            <h1 className="iso-login-title">{brandName}</h1>
            {brandSubtitle && <p className="iso-login-sub">{brandSubtitle}</p>}
          </div>
        </div>

        <div className="iso-login-form-pane">
          <div className="iso-login-form-top">
            <h2 className="iso-login-heading">Oturum Aç</h2>
            <div className="iso-login-top-controls">
              {isQuality ? (
                <GlassButtonGroup size="sm" aria-label="Giriş Görünüm Kontrolleri">
                  {onChangeQualityMode && (
                    <GlassButtonGroupItem
                      type="button"
                      onClick={() => onChangeQualityMode('performance')}
                      aria-label="Performans Moduna Geç"
                      title="Kalite Modu (Liquid Glass) — Performans moduna geçmek için tıklayın"
                      data-testid="isogl-login-quality-toggle"
                    >
                      <Sparkles size={14} aria-hidden="true" />
                    </GlassButtonGroupItem>
                  )}
                  {onToggleTheme && (
                    <GlassButtonGroupItem
                      type="button"
                      onClick={onToggleTheme}
                      aria-label={isDark ? 'Açık Tema' : 'Koyu Tema'}
                      title={isDark ? 'Açık Tema' : 'Koyu Tema'}
                    >
                      {isDark ? (
                        <Sun size={14} aria-hidden="true" />
                      ) : (
                        <Moon size={14} aria-hidden="true" />
                      )}
                    </GlassButtonGroupItem>
                  )}
                </GlassButtonGroup>
              ) : (
                <>
                  {onChangeQualityMode && (
                    <button
                      type="button"
                      className="iso-icon-btn"
                      onClick={() => onChangeQualityMode('quality')}
                      aria-label="Kalite Moduna Geç"
                      title="Performans Modu — Liquid Glass Kalite moduna geç"
                      data-testid="isogl-login-quality-toggle"
                    >
                      <Gauge size={15} aria-hidden="true" />
                    </button>
                  )}
                  {onToggleTheme && (
                    <button
                      type="button"
                      className="iso-icon-btn"
                      onClick={onToggleTheme}
                      aria-label={isDark ? 'Açık Tema' : 'Koyu Tema'}
                      title={isDark ? 'Açık Tema' : 'Koyu Tema'}
                    >
                      {isDark ? (
                        <Sun size={15} aria-hidden="true" />
                      ) : (
                        <Moon size={15} aria-hidden="true" />
                      )}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          <form className="iso-login-form" onSubmit={handleSubmit} noValidate>
            <div className="iso-field">
              <label className="iso-field-label" htmlFor={emailId}>
                E-posta
              </label>
              {isQuality ? (
                <GlassInput
                  id={emailId}
                  type="email"
                  height={42}
                  clearable={false}
                  start={<Mail size={15} aria-hidden="true" />}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="admin@uxigl.io"
                  autoComplete="username"
                  className="w-full"
                  optics={ISO_GLASS_CONTROL_OPTICS}
                  data-testid="isogl-login-email"
                />
              ) : (
                <div className="iso-input-wrap">
                  <span className="iso-input-icon" aria-hidden="true">
                    <Mail size={15} />
                  </span>
                  <input
                    id={emailId}
                    type="email"
                    className="iso-input"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="admin@uxigl.io"
                    autoComplete="username"
                    data-testid="isogl-login-email"
                  />
                </div>
              )}
            </div>

            <div className="iso-field">
              <label className="iso-field-label" htmlFor={passwordId}>
                Parola
              </label>
              {isQuality ? (
                <GlassInput
                  id={passwordId}
                  type={showPassword ? 'text' : 'password'}
                  height={42}
                  clearable={false}
                  start={<Lock size={15} aria-hidden="true" />}
                  end={
                    <button
                      type="button"
                      className="iso-input-eye-inline"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Parolayı gizle' : 'Parolayı göster'}
                    >
                      {showPassword ? (
                        <EyeOff size={15} aria-hidden="true" />
                      ) : (
                        <Eye size={15} aria-hidden="true" />
                      )}
                    </button>
                  }
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  className="w-full"
                  optics={ISO_GLASS_CONTROL_OPTICS}
                  data-testid="isogl-login-password"
                />
              ) : (
                <div className="iso-input-wrap">
                  <span className="iso-input-icon" aria-hidden="true">
                    <Lock size={15} />
                  </span>
                  <input
                    id={passwordId}
                    type={showPassword ? 'text' : 'password'}
                    className="iso-input"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="••••••••••••"
                    autoComplete="current-password"
                    data-testid="isogl-login-password"
                  />
                  <button
                    type="button"
                    className="iso-input-eye"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Parolayı gizle' : 'Parolayı göster'}
                  >
                    {showPassword ? (
                      <EyeOff size={15} aria-hidden="true" />
                    ) : (
                      <Eye size={15} aria-hidden="true" />
                    )}
                  </button>
                </div>
              )}
            </div>

            {blueprints.length > 1 && activeBlueprint && onSelectBlueprint && (
              <div className="iso-field">
                <span className="iso-field-label">Çalışma Alanı</span>
                {isQuality ? (
                  <GlassTabs
                    aria-label="Çalışma Alanı"
                    size="sm"
                    surface="hybrid"
                    value={activeBlueprint.id}
                    onValueChange={onSelectBlueprint}
                    className="w-full justify-between"
                    options={blueprints.map((bp) => ({
                      value: bp.id,
                      label: bp.shortLabel,
                      icon: <Layers size={12} aria-hidden="true" />,
                    }))}
                  />
                ) : (
                  <div
                    className="iso-login-domains"
                    role="radiogroup"
                    aria-label="Çalışma Alanı"
                  >
                    {blueprints.map((bp) => {
                      const selected = bp.id === activeBlueprint.id;
                      return (
                        <button
                          key={bp.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          className={`iso-domain-pill ${selected ? 'is-active' : ''}`}
                          onClick={() => onSelectBlueprint(bp.id)}
                        >
                          <Layers size={12} aria-hidden="true" />
                          <span>{bp.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            <div className="iso-login-row">
              {isQuality ? (
                <GlassCheckbox
                  size="sm"
                  checked={remember}
                  onChange={setRemember}
                  label="Oturumu açık tut"
                  theme={themeName}
                />
              ) : (
                <label className="iso-remember">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>Oturumu açık tut</span>
                </label>
              )}

              {isQuality ? (
                <GlassButton
                  type="button"
                  size="sm"
                  material="clear"
                  pull={false}
                  optics={ISO_GLASS_CONTROL_OPTICS}
                  icon={<Fingerprint size={14} aria-hidden="true" />}
                  iconPosition="start"
                  onClick={onEnter}
                  data-testid="isogl-passkey-btn"
                >
                  Passkey
                </GlassButton>
              ) : (
                <button
                  type="button"
                  className="iso-passkey-link"
                  onClick={onEnter}
                  data-testid="isogl-passkey-btn"
                >
                  <Fingerprint size={14} aria-hidden="true" />
                  <span>Passkey</span>
                </button>
              )}
            </div>

            {error && (
              <p className="iso-login-error" role="alert">
                {error}
              </p>
            )}

            {isQuality ? (
              <GlassButton
                type="submit"
                material="tinted"
                size="lg"
                pull
                optics={ISO_GLASS_CONTROL_OPTICS}
                icon={<ArrowRight size={16} aria-hidden="true" />}
                iconPosition="end"
                className="w-full bg-sky-600 text-white iso-login-enter-glass"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--iso-accent, #0284c7)',
                  color: 'var(--iso-accent-fg, #ffffff)',
                }}
                data-testid="isogl-enter-btn"
              >
                Giriş Yap
              </GlassButton>
            ) : (
              <button
                type="submit"
                className="iso-login-enter"
                data-testid="isogl-enter-btn"
              >
                <span>Giriş Yap</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
