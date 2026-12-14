import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { UNIMATE_REPO_URL } from '../data/unimate';

const NAV_ITEMS = [
  { href: '#demo', label: 'Demo' },
  { href: '#workflows', label: 'Workflows' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#download', label: 'Download' },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
        <a href="#top" className="brand-link" aria-label="UniMate home">
          <img
            src="./assets/icon.svg"
            alt=""
            className="brand-link__icon"
            width={34}
            height={34}
          />
          <span>UniMate.</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a
            href={UNIMATE_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="nav-link"
          >
            GitHub
          </a>
        </nav>

        <div className="header-actions">
          <a href="#download" className="btn btn--primary btn--sm header-actions__desktop">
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
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav__link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={UNIMATE_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="mobile-nav__link"
              onClick={() => setMenuOpen(false)}
            >
              GitHub
            </a>
            <a
              href="#download"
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
