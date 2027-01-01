import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Pause, Play, X } from 'lucide-react';

interface SiteHeaderProps {
  isSubpage?: boolean;
  motionPaused?: boolean;
  onToggleMotion?: () => void;
}

export function SiteHeader({
  isSubpage = false,
  motionPaused = false,
  onToggleMotion,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const prefix = isSubpage ? './index.html' : '';

  const navItems = [
    { href: `${prefix}#demo`, label: 'Film' },
    { href: `${prefix}#workflows`, label: 'Workspace' },
    { href: `${prefix}#values`, label: 'Campus' },
    { href: `${prefix}#architecture`, label: 'Architecture' },
    { href: './terms.html', label: 'Terms', active: isSubpage },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a
          href={isSubpage ? './index.html' : '#top'}
          className="brand-link"
          aria-label="UniMate home"
          onClick={closeMenu}
        >
          <img
            src="./assets/icon.svg"
            alt=""
            className="brand-link__icon"
            width={44}
            height={34}
          />
          <span>
            UniMate<span className="brand-dot">.</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`nav-link${item.active ? ' nav-link--active' : ''}`}
              aria-current={item.active ? 'page' : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          {onToggleMotion && (
            <button
              type="button"
              className="nav-icon-btn"
              onClick={onToggleMotion}
              aria-label={motionPaused ? 'Play motion and demo video' : 'Pause motion and demo video'}
              title={motionPaused ? 'Play motion' : 'Pause motion'}
            >
              {motionPaused ? (
                <Play size={15} aria-hidden="true" />
              ) : (
                <Pause size={15} aria-hidden="true" />
              )}
            </button>
          )}

          <a
            href={`${prefix}#download`}
            className="btn btn--primary btn--sm header-actions__desktop"
            onClick={closeMenu}
          >
            <span>Download</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile">
          <div className="mobile-nav__list">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="mobile-nav__link"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              href={`${prefix}#download`}
              className="btn btn--primary mobile-nav__cta"
              onClick={closeMenu}
            >
              <span>Download UniMate</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
