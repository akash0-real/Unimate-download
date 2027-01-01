import { useEffect, useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DOWNLOAD_TARGETS, detectUserPlatform } from '../data/unimate';

interface HeroSectionProps {
  motionPaused: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ motionPaused }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const disableMotion = motionPaused || Boolean(prefersReduced);

  const primaryTarget = useMemo(() => {
    const platform = detectUserPlatform();
    return DOWNLOAD_TARGETS.find((t) => t.id === platform) ?? DOWNLOAD_TARGETS[0];
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // 3 distinct scroll speeds for genuine 2.5D depth separation
  const farY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const nearLeftY = useTransform(scrollYProgress, [0, 1], [0, -130]);
  const nearRightY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const backdropWordY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const backdropWordOpacity = useTransform(scrollYProgress, [0, 0.75], [0.09, 0]);

  // Subtle opposing fine-pointer parallax (disabled on touch devices & reduced motion)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || disableMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      stage.style.setProperty('--px', currentX.toFixed(4));
      stage.style.setProperty('--py', currentY.toFixed(4));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      stage.style.removeProperty('--px');
      stage.style.removeProperty('--py');
    };
  }, [disableMotion]);

  const reveal = (delay: number) =>
    disableMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: EASE },
        };

  return (
    <section id="top" ref={heroRef} className="hero" aria-labelledby="hero-heading">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container container--wide">
        <div className="hero__content">
          <motion.h1 id="hero-heading" className="hero__title" {...reveal(0.02)}>
            Your campus, finally in sync.
          </motion.h1>

          <motion.p className="hero__subtitle" {...reveal(0.1)}>
            Co-work at live Study Tables, unblock bugs in 15 minutes, and ship projects with
            verified classmates on your college domain.
          </motion.p>

          <motion.div className="hero__actions" {...reveal(0.16)}>
            <a href="#download" className="btn btn--ink btn--lg">
              <span>Download for {primaryTarget.name}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* 3-Plane 2.5D Parallax Product Stage */}
        <div ref={stageRef} className="hero-stage" aria-label="UniMate desktop workspace preview">
          {/* Z-Sandwiched monumental background wordmark behind midground screen */}
          <motion.div
            className="hero-stage__wordmark"
            aria-hidden="true"
            style={disableMotion ? undefined : { y: backdropWordY, opacity: backdropWordOpacity }}
          >
            UniMate
          </motion.div>

          {/* Plane 1 (z-far): Architectural backdrop frame */}
          <motion.div
            className="hero-stage__plane hero-stage__plane--far"
            aria-hidden="true"
            style={disableMotion ? undefined : { y: farY }}
          >
            <div className="hero-stage__backdrop-card" />
          </motion.div>

          {/* Plane 2 (z-mid): Primary real product screenshot */}
          <motion.div
            className="hero-stage__plane hero-stage__plane--mid"
            style={disableMotion ? undefined : { y: midY }}
            {...reveal(0.2)}
          >
            <div className="hero-stage__window">
              <div className="hero-stage__chrome" aria-hidden="true">
                <span className="hero-stage__dot hero-stage__dot--terra" />
                <span className="hero-stage__dot hero-stage__dot--sand" />
                <span className="hero-stage__dot hero-stage__dot--sage" />
              </div>
              <img
                src="./screenshots/home.png"
                alt="UniMate desktop workspace showing active campus connections, directory, and teams"
                className="hero-stage__img"
                width={1920}
                height={1080}
                fetchPriority="high"
              />
            </div>
          </motion.div>

          {/* Plane 3 (z-near left): Foreground Study Table card with opposing pointer parallax */}
          <motion.figure
            className="hero-stage__plane hero-stage__plane--near-left"
            style={disableMotion ? undefined : { y: nearLeftY }}
            {...reveal(0.28)}
          >
            <div className="hero-stage__float-card hero-stage__float-card--sage">
              <img
                src="./screenshots/study-table.png"
                alt="Live Study Table co-working desks"
                className="hero-stage__float-img"
                loading="eager"
              />
              <figcaption className="hero-stage__float-caption">
                Live Study Tables
              </figcaption>
            </div>
          </motion.figure>

          {/* Plane 3 (z-near right): Foreground Unblock Card with opposing pointer parallax */}
          <motion.figure
            className="hero-stage__plane hero-stage__plane--near-right"
            style={disableMotion ? undefined : { y: nearRightY }}
            {...reveal(0.34)}
          >
            <div className="hero-stage__float-card hero-stage__float-card--sand">
              <img
                src="./screenshots/unblock.png"
                alt="15-minute Unblock Card debugging queue"
                className="hero-stage__float-img"
                loading="eager"
              />
              <figcaption className="hero-stage__float-caption">
                15-minute Unblock sprints
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
