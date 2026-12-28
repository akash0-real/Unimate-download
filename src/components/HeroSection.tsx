import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';
import {
  CREATOR_GITHUB_URL,
  DOWNLOAD_TARGETS,
  UNIMATE_VERSION,
  detectUserPlatform,
} from '../data/unimate';
import { KineticField } from './KineticField';

interface HeroSectionProps {
  motionPaused: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ motionPaused }: HeroSectionProps) {
  const primaryTarget = useMemo(() => {
    const platform = detectUserPlatform();
    return DOWNLOAD_TARGETS.find((t) => t.id === platform) ?? DOWNLOAD_TARGETS[0];
  }, []);

  const reveal = (delay: number) =>
    motionPaused
      ? {}
      : {
          initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 0.55, delay, ease: EASE },
        };

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <KineticField paused={motionPaused} />

      <div className="container">
        <div className="hero__content">
          <motion.h1 id="hero-heading" className="hero__title" {...reveal(0.02)}>
            WELCOME to
            <br />
            <span className="hero__accent">Unimate</span>
          </motion.h1>

          <motion.p className="hero__subtitle" {...reveal(0.1)}>
            <span className="hero__subtitle-line">
              Join live Study Tables, clear blockers in 15-minute sprints, and form hackathon teams
              today.
            </span>
            <span className="hero__subtitle-line">
              Built in Rust for native desktop and web — isolated to your college, never trained on
              by AI.
            </span>
          </motion.p>

          <motion.div className="hero__actions" {...reveal(0.18)}>
            <a href="#download" className="btn btn--ink btn--lg">
              <span>Download now for {primaryTarget.name}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a href="#workflows" className="btn btn--primary btn--lg">
              <span>Tour the workspace</span>
            </a>
          </motion.div>

          <motion.div className="hero__social-row" {...reveal(0.25)}>
            <span>{UNIMATE_VERSION}</span>
            <span className="hero__social-sep" aria-hidden="true">
              ·
            </span>
            <span>Linux · macOS · Windows · Web PWA</span>
            <span className="hero__social-sep" aria-hidden="true">
              ·
            </span>
            <a
              href={CREATOR_GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
              aria-label="Akash on GitHub"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
