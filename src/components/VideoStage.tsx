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

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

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

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.84, 1]);
  const y = useTransform(smoothProgress, [0, 1], [48, 0]);
  const borderRadius = useTransform(smoothProgress, [0, 1], [38, 22]);
  const opacity = useTransform(smoothProgress, [0, 0.35, 1], [0.72, 0.94, 1]);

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
            className="video-stage__frame"
            style={
              shouldPause
                ? undefined
                : {
                    scale,
                    y,
                    borderRadius,
                    opacity,
                  }
            }
          >
            {hasVideo ? (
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
              />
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
