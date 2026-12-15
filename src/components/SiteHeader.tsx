import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

interface SiteHeaderProps {
  isSubpage?: boolean;
}

export function SiteHeader({ isSubpage = false }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const prefix = isSubpage ? './index.html' : '';
  const navItems = [
    { href: `${prefix}#demo`, label: 'Demo' },
    { href: `${prefix}#workflows`, label: 'Workflows' },
    { href: `${prefix}#architecture`, label: 'Architecture' },
    { href: `${prefix}#download`, label: 'Download' },
    { href: './terms.html', label: 'Terms', active: isSubpage },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a
          href={isSubpage ? './index.html' : '#top'}
          className="brand-link"
          aria-label="UniMate home"
        >
          <img
            src="./assets/icon.svg"
            alt=""
            className="brand-link__icon"
            width={46}
            height={36}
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
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={`${prefix}#download`}
            className="btn btn--primary btn--sm header-actions__desktop"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download</span>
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
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={`${prefix}#download`}
              className="btn btn--primary"
              onClick={() => setMenuOpen(false)}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download UniMate</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
