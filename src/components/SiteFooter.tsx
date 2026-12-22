import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Github } from 'lucide-react';
import { CREATOR_GITHUB_URL } from '../data/unimate';

interface SiteFooterProps {
  isSubpage?: boolean;
  motionPaused?: boolean;
}

const WORDMARK_LETTERS = ['U', 'n', 'i', 'M', 'a', 't', 'e'];

export function SiteFooter({ isSubpage = false, motionPaused = false }: SiteFooterProps) {
  const prefix = isSubpage ? './index.html' : '';
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || motionPaused) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setRevealed(true);
        } else {
          setRevealed(false);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [motionPaused]);

  const isVisible = revealed || motionPaused;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href={isSubpage ? './index.html' : '#top'} className="brand-link">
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
            <p className="footer-brand__desc">
              Verified campus collaboration OS built in Rust. Human-only workspaces isolated to
              your college domain.
            </p>
            <div className="footer-brand__actions">
              <a href={`${prefix}#download`} className="btn btn--ink btn--sm">
                <span>Download UniMate</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                href={CREATOR_GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="footer-brand__repo"
                aria-label="Creator on GitHub"
              >
                <Github size={17} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-col__heading">Product</h3>
            <ul className="footer-col__list">
              <li>
                <a href={`${prefix}#demo`} className="footer-col__link">
                  Product video
                </a>
              </li>
              <li>
                <a href={`${prefix}#workflows`} className="footer-col__link">
                  Workspace screens
                </a>
              </li>
              <li>
                <a href={`${prefix}#values`} className="footer-col__link">
                  Core values
                </a>
              </li>
              <li>
                <a href={`${prefix}#architecture`} className="footer-col__link">
                  Architecture
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__heading">Downloads</h3>
            <ul className="footer-col__list">
              <li>
                <a href={`${prefix}#download`} className="footer-col__link">
                  Linux x86_64
                </a>
              </li>
              <li>
                <a href={`${prefix}#download`} className="footer-col__link">
                  macOS Apple Silicon
                </a>
              </li>
              <li>
                <a href={`${prefix}#download`} className="footer-col__link">
                  Windows x86_64
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col__heading">Legal &amp; Community</h3>
            <ul className="footer-col__list">
              <li>
                <a href="./terms.html" className="footer-col__link">
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a href="./terms.html#license" className="footer-col__link">
                  Proprietary License
                </a>
              </li>
              <li>
                <a href="./terms.html#what-we-collect" className="footer-col__link">
                  What We Collect
                </a>
              </li>
              <li>
                <a href="./terms.html#no-ai" className="footer-col__link">
                  Zero-AI Data Pledge
                </a>
              </li>
              <li>
                <a
                  href={CREATOR_GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  Creator on GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          ref={wordmarkRef}
          className={`footer-wordmark${isVisible ? ' footer-wordmark--visible' : ''}`}
          aria-hidden="true"
        >
          {WORDMARK_LETTERS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="footer-wordmark__char"
              style={{ transitionDelay: `${idx * 42}ms` }}
            >
              {char}
            </span>
          ))}
          <span
            className="footer-wordmark__char footer-wordmark__dot brand-dot"
            style={{ transitionDelay: `${WORDMARK_LETTERS.length * 42 + 60}ms` }}
          >
            .
          </span>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Akash Bisht · UniMate. All rights reserved. Proprietary software.</span>
          <span>Human-only campus workspaces. Never used for AI training.</span>
        </div>
      </div>
    </footer>
  );
}
