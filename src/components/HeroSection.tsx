import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Pause, Play } from 'lucide-react';
import { DOWNLOAD_TARGETS, UNIMATE_VERSION, detectUserPlatform } from '../data/unimate';
import { KineticField } from './KineticField';

export function HeroSection() {
  const [motionPaused, setMotionPaused] = useState(false);

  const primaryTarget = useMemo(() => {
    const platform = detectUserPlatform();
    return DOWNLOAD_TARGETS.find((t) => t.id === platform) ?? DOWNLOAD_TARGETS[0];
  }, []);

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <KineticField paused={motionPaused} />

      <div className="container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 id="hero-heading" className="hero__title">
            Your campus, built for real work.
          </h1>

          <p className="hero__subtitle">
            Verified campus collaboration OS in Rust. Co-work at live Study Tables, unblock in 15
            minutes, and ship projects with classmates.
          </p>

          <div className="hero__actions">
            <a
              href={primaryTarget.downloadUrl}
              className="btn btn--primary btn--lg"
            >
              <Download size={18} aria-hidden="true" />
              <span>Download for {primaryTarget.name}</span>
            </a>

            <a href="#workflows" className="btn btn--lg">
              <span>Explore screenshots</span>
            </a>
          </div>

          <div className="hero__meta">
            <span className="pill pill--white">{UNIMATE_VERSION}</span>
            <span>Linux, macOS, Windows, and Web PWA</span>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        className="motion-toggle"
        onClick={() => setMotionPaused((prev) => !prev)}
        aria-label={motionPaused ? 'Play background animation' : 'Pause background animation'}
      >
        {motionPaused ? (
          <>
            <Play size={13} aria-hidden="true" />
            <span>Play motion</span>
          </>
        ) : (
          <>
            <Pause size={13} aria-hidden="true" />
            <span>Pause motion</span>
          </>
        )}
      </button>
    </section>
  );
}
