import { ArrowRight, Check, Lock, ShieldCheck, Timer } from 'lucide-react';

const STACK_BADGES = [
  'Rust 1.85+',
  'Rune UI',
  'Axum 0.8',
  'SQLite WAL / Postgres',
  'Rune WebAssembly (/web/)',
];

export function CoreValuesSection() {
  return (
    <>
      <section className="stack-band" aria-labelledby="stack-heading">
        <div className="container">
          <div className="stack-band__inner">
            <h2 id="stack-heading" className="stack-band__heading">
              Built on a native Rust stack
            </h2>
            <p className="stack-band__sub">
              Native 60+ FPS desktop performance paired with a Rune WebAssembly web app and SHA-256
              verified downloads.
            </p>
            <ul className="stack-band__list" aria-label="Core technologies">
              {STACK_BADGES.map((badge) => (
                <li key={badge} className="stack-band__item">
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="values" className="section values-section" aria-labelledby="values-heading">
        <div className="container">
          <div className="values-header">
            <h2 id="values-heading" className="values-title">
              Our core <em className="accent-italic">values</em>
            </h2>
            <p className="values-subtitle">
              Sign in with a .edu, .edu.in, or .ac.in OTP. Every directory, Study Table, and message
              thread stays isolated to verified students on your campus — with no bots and no AI
              training on student data.
            </p>

            <div className="values-row">
              <a href="./terms.html#no-ai" className="btn btn--sm values-pill-link">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Read our Zero-AI Pledge</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>

              <span className="values-check">
                <Timer size={17} aria-hidden="true" className="values-check__icon" />
                <span>Ephemeral Study Tables &amp; Unblocks</span>
              </span>

              <span className="values-check">
                <Lock size={16} aria-hidden="true" className="values-check__icon" />
                <span>Locked to your college domain</span>
              </span>
            </div>
          </div>

          <div className="values-showcase-frame">
            <div className="values-showcase-mat">
              <img
                src="./screenshots/study-table.png"
                alt="UniMate live Study Table desks inside a verified campus workspace"
                className="values-showcase-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="values-showcase-bar">
              <div className="values-showcase-note">
                <Check size={16} aria-hidden="true" className="values-showcase-check" />
                <span>
                  Ephemeral Study Tables and 15m Unblock sessions delete automatically when the
                  sprint ends.
                </span>
              </div>

              <div className="values-showcase-links">
                <a href="./terms.html#no-ai" className="inline-link">
                  Zero-AI Pledge
                </a>
                <a href="./terms.html" className="inline-link">
                  Terms &amp; Data Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
