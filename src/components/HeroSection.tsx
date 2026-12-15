import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Download, Pause, Play } from 'lucide-react';
import { DOWNLOAD_TARGETS, UNIMATE_VERSION, detectUserPlatform } from '../data/unimate';
import { KineticField } from './KineticField';

interface HeroSectionProps {
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export function HeroSection({ motionPaused, onToggleMotion }: HeroSectionProps) {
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
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 id="hero-heading" className="hero__title">
            Campus collaboration, verified by email.
          </h1>

          <p className="hero__subtitle">
            Native Rust desktop app and web PWA for live Study Tables, 15-minute Unblock Cards, and
            campus Ship Rooms.
          </p>

          <div className="hero__actions">
            <a href={primaryTarget.downloadUrl} className="btn btn--primary btn--lg">
              <Download size={18} aria-hidden="true" />
              <span>Download for {primaryTarget.name}</span>
            </a>

            <a href="#architecture" className="btn btn--lg">
              <span>View architecture</span>
            </a>
          </div>

          <p className="hero__meta">
            {UNIMATE_VERSION}, Linux, macOS, Windows, and Web PWA
          </p>
        </motion.div>
      </div>

      <button
        type="button"
        className="motion-toggle"
        onClick={onToggleMotion}
        aria-label={motionPaused ? 'Play motion and demo video' : 'Pause motion and demo video'}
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
