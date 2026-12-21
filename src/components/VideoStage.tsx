import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import { DEMO_VIDEO_SRC } from '../data/unimate';

interface VideoStageProps {
  motionPaused: boolean;
}

export function VideoStage({ motionPaused }: VideoStageProps) {
  const hasVideo = DEMO_VIDEO_SRC.trim().length > 0;
  const stageRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
  const shouldPause = motionPaused || Boolean(prefersReduced);

  const tryPlay = () => {
    const video = videoRef.current;
    if (!video || shouldPause) return;
    // Ensure muted property is explicitly set on the DOM node so browser autoplay always succeeds
    video.muted = true;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Autoplay blocked by browser policy
      });
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    if (shouldPause) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Autoplay blocked by browser policy
        });
      }
    }
  }, [shouldPause]);

  // Calmer Zen-inspired entrance: frame peeks up substantially beneath the hero and settles to 1.0
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 98%', 'start 30%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 30,
    mass: 0.25,
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.92, 1]);
  const y = useTransform(smoothProgress, [0, 1], [28, 0]);
  const borderRadius = useTransform(smoothProgress, [0, 1], [28, 22]);

  return (
    <section
      id="demo"
      ref={stageRef}
      className="video-stage"
      aria-label="Product walkthrough video"
    >
      <div className="container container--wide">
        <div className="video-stage__viewport">
          <motion.div
            className="video-stage__monolith"
            style={
              shouldPause
                ? undefined
                : {
                    scale,
                    y,
                    borderRadius,
                  }
            }
          >
            <div className="video-stage__chrome" aria-hidden="true">
              <div className="video-stage__dots">
                <span className="video-stage__dot video-stage__dot--terracotta" />
                <span className="video-stage__dot video-stage__dot--sand" />
                <span className="video-stage__dot video-stage__dot--sage" />
              </div>
              <span className="video-stage__chrome-label">
                unimate-desktop · live campus walkthrough
              </span>
              <span className="video-stage__chrome-spacer" />
            </div>

            {hasVideo ? (
              <div className="video-stage__screen">
                <video
                  ref={videoRef}
                  className="video-stage__video"
                  src={DEMO_VIDEO_SRC}
                  autoPlay={!shouldPause}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster="./screenshots/home.png"
                  onLoadedData={tryPlay}
                  onCanPlay={tryPlay}
                />
              </div>
            ) : (
              <div className="video-stage__blank" role="region" aria-label="Video placeholder">
                <div className="video-stage__play-badge" aria-hidden="true">
                  <Play size={26} />
                </div>
                <p className="video-stage__blank-title">Product walkthrough video</p>
                <p className="video-stage__blank-note">
                  Reserved 16:9 stage for the UniMate walkthrough reel. Drop your video file in{' '}
                  <code>public/media/</code> when ready.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
