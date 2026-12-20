import { Globe, Moon, Sun } from 'lucide-react';
import { GithubIcon } from '../../../../../components/brand/GithubIcon';
import { Button } from '../../../../../components/primitives';
import type { LocaleCode, NavLinkItem, ThemeMode, UiCopy } from '../../types';
import { openExternalUrl, scrollToSection } from '../../navigation';
import livacordDarkLogo from '../../assets/livacord-dark.svg';
import livacordLightLogo from '../../assets/livacord-light.svg';

interface NavbarProps {
  links: readonly NavLinkItem[];
  ui: UiCopy;
  theme: ThemeMode;
  locale: LocaleCode;
  onToggleTheme: () => void;
  onSwitchLocale: (locale: LocaleCode) => void;
}

export function Navbar({
  links,
  ui,
  theme,
  locale,
  onToggleTheme,
  onSwitchLocale,
}: NavbarProps) {
  const nextLocale: LocaleCode = locale === 'tr' ? 'en' : 'tr';
  const headerLogoSrc = theme === 'dark' ? livacordDarkLogo : livacordLightLogo;

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="navbar-logo" aria-label="Livacord">
          <img
            src={headerLogoSrc}
            alt="Livacord"
            className="navbar-logo-desktop"
            width={148}
            height={26}
          />
          <img
            src="/demos/livacord/logo/livacord-amblem-trimmed.png"
            alt="Livacord"
            className="navbar-logo-mobile"
            width={45}
            height={28}
          />
        </a>

        <nav className="navbar-links" aria-label="Primary Navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <Button
            variant="glass"
            size="sm"
            pill
            leadingIcon={<Globe size={14} />}
            onClick={() => onSwitchLocale(nextLocale)}
            aria-label={`Switch language to ${nextLocale.toUpperCase()}`}
          >
            {locale.toUpperCase()}
          </Button>

          <Button
            variant="glass"
            size="sm"
            pill
            iconOnly
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? ui.themeToLight : ui.themeToDark}
            title={theme === 'dark' ? ui.themeToLight : ui.themeToDark}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </Button>

          <span className="navbar-github-btn">
            <Button
              variant="glass"
              size="sm"
              pill
              leadingIcon={<GithubIcon size={15} />}
              onClick={() => openExternalUrl('https://github.com/umitunc/livacord')}
            >
              GitHub
            </Button>
          </span>

          <Button
            variant="filled"
            size="sm"
            pill
            onClick={() => scrollToSection('architecture')}
          >
            {ui.navQuickStart}
          </Button>
        </div>
      </div>
    </header>
  );
}
