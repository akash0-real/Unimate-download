import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ExternalLink, Menu, Pause, Play, X } from 'lucide-react';
import { CREATOR_GITHUB_URL } from '../data/unimate';

interface SiteHeaderProps {
  isSubpage?: boolean;
  motionPaused?: boolean;
  onToggleMotion?: () => void;
}

type DropdownId = 'explore' | 'resources' | null;

export function SiteHeader({
  isSubpage = false,
  motionPaused = false,
  onToggleMotion,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownId>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  const prefix = isSubpage ? './index.html' : '';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const toggleDropdown = (id: Exclude<DropdownId, null>) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  const closeAll = () => {
    setOpenDropdown(null);
    setMenuOpen(false);
  };

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner" ref={navRef}>
        <a
          href={isSubpage ? './index.html' : '#top'}
          className="brand-link"
          aria-label="UniMate home"
          onClick={closeAll}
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
          <div className="nav-dropdown">
            <button
              type="button"
              className={`nav-link nav-dropdown__trigger${openDropdown === 'explore' ? ' nav-link--active' : ''}`}
              aria-expanded={openDropdown === 'explore'}
              aria-controls="dropdown-explore"
              onClick={() => toggleDropdown('explore')}
            >
              <span>Explore</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`nav-dropdown__chevron${openDropdown === 'explore' ? ' nav-dropdown__chevron--open' : ''}`}
              />
            </button>

            {openDropdown === 'explore' && (
              <div
                id="dropdown-explore"
                className="nav-dropdown__panel nav-dropdown__panel--bento surface-card"
              >
                <div className="nav-dropdown__featured">
                  <div>
                    <span className="pill pill--surface">Interactive tour</span>
                    <p className="nav-dropdown__featured-title serif">Workspace Tour</p>
                    <p className="nav-dropdown__desc">
                      Explore all 8 live campus screens — Study Tables, 15m Unblock, Teams, and DMs.
                    </p>
                  </div>
                  <a
                    href={`${prefix}#workflows`}
                    className="btn btn--ink btn--sm nav-dropdown__featured-cta"
                    onClick={closeAll}
                  >
                    <span>Explore screens</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>

                <div className="nav-dropdown__side">
                  <a
                    href={`${prefix}#demo`}
                    className="nav-dropdown__item"
                    onClick={closeAll}
                  >
                    <span className="nav-dropdown__item-title">Product Demo</span>
                    <span className="nav-dropdown__desc">
                      Watch the native Rust desktop and WebAssembly walkthrough.
                    </span>
                  </a>

                  <a
                    href={`${prefix}#architecture`}
                    className="nav-dropdown__item"
                    onClick={closeAll}
                  >
                    <span className="nav-dropdown__item-title">Architecture</span>
                    <span className="nav-dropdown__desc">
                      Inspect the Axum 0.8, Rune (Native + WASM), and SSE blueprint.
                    </span>
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="nav-dropdown">
            <button
              type="button"
              className={`nav-link nav-dropdown__trigger${openDropdown === 'resources' ? ' nav-link--active' : ''}`}
              aria-expanded={openDropdown === 'resources'}
              aria-controls="dropdown-resources"
              onClick={() => toggleDropdown('resources')}
            >
              <span>Resources</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`nav-dropdown__chevron${openDropdown === 'resources' ? ' nav-dropdown__chevron--open' : ''}`}
              />
            </button>

            {openDropdown === 'resources' && (
              <div
                id="dropdown-resources"
                className="nav-dropdown__panel nav-dropdown__panel--stack surface-card"
              >
                <a href="./terms.html" className="nav-dropdown__item" onClick={closeAll}>
                  <span className="nav-dropdown__item-title">Terms &amp; Privacy</span>
                  <span className="nav-dropdown__desc">
                    Campus eligibility and data collection matrix.
                  </span>
                </a>

                <a href="./terms.html#license" className="nav-dropdown__item" onClick={closeAll}>
                  <span className="nav-dropdown__item-title">Proprietary License</span>
                  <span className="nav-dropdown__desc">
                    All Rights Reserved — closed-source software terms.
                  </span>
                </a>

                <a href="./terms.html#no-ai" className="nav-dropdown__item" onClick={closeAll}>
                  <span className="nav-dropdown__item-title">Zero-AI Pledge</span>
                  <span className="nav-dropdown__desc">
                    Human-only workspaces. Never used for AI training.
                  </span>
                </a>

                <a
                  href={CREATOR_GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="nav-dropdown__item"
                  onClick={closeAll}
                >
                  <span className="nav-dropdown__item-title">
                    GitHub Profile
                    <ExternalLink size={13} aria-hidden="true" />
                  </span>
                  <span className="nav-dropdown__desc">
                    Follow updates and releases from the creator.
                  </span>
                </a>
              </div>
            )}
          </div>

          <a href={`${prefix}#values`} className="nav-link" onClick={closeAll}>
            Core Values
          </a>

          <a
            href="./terms.html"
            className={`nav-link${isSubpage ? ' nav-link--active' : ''}`}
            aria-current={isSubpage ? 'page' : undefined}
            onClick={closeAll}
          >
            Terms
          </a>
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
                <Play size={16} aria-hidden="true" />
              ) : (
                <Pause size={16} aria-hidden="true" />
              )}
            </button>
          )}

          <a
            href={`${prefix}#download`}
            className="btn btn--primary btn--sm header-actions__desktop"
            onClick={closeAll}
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
            <div className="mobile-nav__group">
              <p className="mobile-nav__heading">Explore</p>
              <a href={`${prefix}#workflows`} className="mobile-nav__link" onClick={closeAll}>
                Workspace Tour
              </a>
              <a href={`${prefix}#demo`} className="mobile-nav__link" onClick={closeAll}>
                Product Demo
              </a>
              <a href={`${prefix}#architecture`} className="mobile-nav__link" onClick={closeAll}>
                Architecture
              </a>
            </div>

            <div className="mobile-nav__group">
              <p className="mobile-nav__heading">Resources</p>
              <a href="./terms.html" className="mobile-nav__link" onClick={closeAll}>
                Terms &amp; Privacy
              </a>
              <a href="./terms.html#license" className="mobile-nav__link" onClick={closeAll}>
                Proprietary License
              </a>
              <a href="./terms.html#no-ai" className="mobile-nav__link" onClick={closeAll}>
                Zero-AI Pledge
              </a>
              <a
                href={CREATOR_GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="mobile-nav__link"
                onClick={closeAll}
              >
                GitHub Profile
              </a>
            </div>

            <a href={`${prefix}#values`} className="mobile-nav__link" onClick={closeAll}>
              Core Values
            </a>

            <a
              href={`${prefix}#download`}
              className="btn btn--primary mobile-nav__cta"
              onClick={closeAll}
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
