import { Check } from 'lucide-react';
import { ARCHITECTURE_PILLARS } from '../data/unimate';

export function ArchitectureSection() {
  return (
    <section id="architecture" className="section" aria-labelledby="architecture-heading">
      <div className="container">
        <div className="section__header">
          <h2 id="architecture-heading" className="section__title">
            Three Rust crates and a zero-dep PWA.
          </h2>
          <p className="section__subtitle">
            One shared domain crate powers the native desktop client, the Axum server, and the
            built-in web companion.
          </p>
        </div>

        <div className="pillars-grid">
          {ARCHITECTURE_PILLARS.map((pillar) => {
            const cardClass =
              pillar.tint === 'surface'
                ? 'surface-card pillar-card'
                : `surface-card surface-card--${pillar.tint} pillar-card`;

            return (
              <article key={pillar.id} className={cardClass}>
                <div className="pillar-card__top">
                  <span className="pill pill--surface">{pillar.tag}</span>
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </div>

                <ul className="pillar-card__points">
                  {pillar.points.map((point) => (
                    <li key={point} className="pillar-card__point">
                      <Check size={15} className="tour-info__icon" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
