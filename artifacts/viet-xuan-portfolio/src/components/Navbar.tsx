import { Menu, X } from 'lucide-react';
import { dictionary, profileConfig, type Lang } from '@/data/portfolio';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  activeSection: string;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}

export function Navbar({
  lang,
  onToggleLang,
  activeSection,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
}: NavbarProps) {
  const t = dictionary[lang];

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a
          className="brand-monogram"
          href="#home"
          aria-label={
            lang === 'vi'
              ? `${profileConfig.fullName.vi} — Trang chủ`
              : `${profileConfig.fullName.en} — Home`
          }
        >
          {profileConfig.monogram.split('.').map((part, idx, arr) => (
            <span key={idx} className="monogram-part">
              {part}
              {idx < arr.length - 1 && <span className="monogram-dot">.</span>}
            </span>
          ))}
        </a>

        <nav
          className="desktop-nav"
          aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Main navigation'}
        >
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeSection === item.id ? 'active' : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div
            className="lang-switch"
            role="group"
            aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Choose language'}
          >
            <button
              type="button"
              className={lang === 'vi' ? 'lang-btn is-active' : 'lang-btn'}
              onClick={() => onToggleLang('vi')}
              aria-pressed={lang === 'vi'}
              data-testid="button-language-vi"
            >
              VI
            </button>
            <button
              type="button"
              className={lang === 'en' ? 'lang-btn is-active' : 'lang-btn'}
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              data-testid="button-language-en"
            >
              EN
            </button>
          </div>

          <button
            className="mobile-toggle"
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen
                ? lang === 'vi'
                  ? 'Đóng điều hướng'
                  : 'Close navigation'
                : lang === 'vi'
                  ? 'Mở điều hướng'
                  : 'Open navigation'
            }
            data-testid="button-menu"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="mobile-drawer"
          aria-label={lang === 'vi' ? 'Điều hướng di động' : 'Mobile navigation'}
        >
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeSection === item.id ? 'is-active' : ''}
              onClick={onCloseMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
