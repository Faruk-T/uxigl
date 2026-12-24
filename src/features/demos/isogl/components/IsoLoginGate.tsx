import React, { useId, useState } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Fingerprint,
  Lock,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import type { IsoBrandLogoConfig } from '../domain/types';
import { resolveBrandLogoUrl } from '../engine/IsoTextureLoader';
import {
  IsoGlassCapsuleLayer,
  IsoGlassControlLayer,
} from './IsoGlassPrimitives';

export interface IsoLoginGateProps {
  brandLogo?: IsoBrandLogoConfig;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onEnter: () => void;
}

/**
 * ============================================================================
 * IsoGL — ISOMETRIC 3D LOGIN PAGE
 * ============================================================================
 * Tactile isometric login screen featuring the 3D isometric uxiGL logo
 * pedestal, credentials form, and passkey quick-login.
 */
export const IsoLoginGate: React.FC<IsoLoginGateProps> = ({
  brandLogo,
  isDark = false,
  onToggleTheme,
  onEnter,
}) => {
  const logoSrc = resolveBrandLogoUrl(brandLogo);
  const brandName = brandLogo?.name ?? 'uxiGL';
  const brandSubtitle = brandLogo?.subtitle;
  const emailId = useId();
  const passwordId = useId();
  const [email, setEmail] = useState('admin@uxigl.io');
  const [password, setPassword] = useState('uxigl-isometric-2026');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        data-glass-host=""
        role="dialog"
        aria-label="uxiGL Giriş"
      >
        <IsoGlassCapsuleLayer />
        <div className="iso-login-visual">
          <div className="iso-login-iso-grid" aria-hidden="true" />

          <div className="iso-login-pedestal">
            <div className="iso-login-pedestal-ring" aria-hidden="true" />
            <img
              className="iso-login-logo-img"
              src={logoSrc}
              alt={`${brandName} Logo`}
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
          </div>

          <form className="iso-login-form" onSubmit={handleSubmit} noValidate>
            <div className="iso-field">
              <label className="iso-field-label" htmlFor={emailId}>
                E-posta
              </label>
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
            </div>

            <div className="iso-field">
              <label className="iso-field-label" htmlFor={passwordId}>
                Parola
              </label>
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
            </div>

            <div className="iso-login-row">
              <label className="iso-remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Oturumu açık tut</span>
              </label>
              <button
                type="button"
                className="iso-passkey-link"
                onClick={onEnter}
                data-testid="isogl-passkey-btn"
              >
                <Fingerprint size={14} aria-hidden="true" />
                <span>Passkey</span>
              </button>
            </div>

            {error && (
              <p className="iso-login-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              data-glass-host=""
              className="iso-login-enter iso-glass-control"
              data-testid="isogl-enter-btn"
            >
              <IsoGlassControlLayer material="tinted" pull />
              <span>Giriş Yap</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
