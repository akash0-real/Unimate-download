import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ARCHITECTURE_PILLARS } from '../data/unimate';

export function ArchitectureSection() {
  return (
    <section id="architecture" className="section" aria-labelledby="architecture-heading">
      <div className="container">
        <div className="section__header">
          <h2 id="architecture-heading" className="section__title">
            Rust speed, everywhere you work.
          </h2>
          <p className="section__subtitle">
            A 3-crate Rust monorepo paired with a zero-dependency web companion, sharing one
            camelCase HTTP and SSE contract.
          </p>
        </div>

        <div className="pillars-grid">
          {ARCHITECTURE_PILLARS.map((pillar, idx) => {
            const cardClass =
              pillar.tint === 'white'
                ? 'surface-card pillar-card'
                : `surface-card surface-card--${pillar.tint} pillar-card`;

            return (
              <motion.article
                key={pillar.id}
                className={cardClass}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="pillar-card__top">
                  <span className="pill pill--white">{pillar.tag}</span>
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
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
