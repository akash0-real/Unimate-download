import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { DEMO_VIDEO_SRC } from '../data/unimate';

interface VideoStageProps {
  motionPaused: boolean;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function VideoStage({ motionPaused }: VideoStageProps) {
  const hasVideo = DEMO_VIDEO_SRC.trim().length > 0;
  const stageRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
  const shouldPause = motionPaused || Boolean(prefersReduced);

  const [isPlaying, setIsPlaying] = useState(!shouldPause);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const tryPlay = () => {
    const video = videoRef.current;
    if (!video || shouldPause) return;
    video.muted = isMuted;
    const playPromise = video.play();
    if (playPromise) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    if (shouldPause) {
      video.pause();
      setIsPlaying(false);
    } else {
      const playPromise = video.play();
      if (playPromise) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  }, [shouldPause, isMuted]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !isMuted;
    video.muted = next;
    setIsMuted(next);
  };

  const handleSeek = (value: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(duration) || duration <= 0) return;
    const target = (value / 100) * duration;
    video.currentTime = target;
    setCurrentTime(target);
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      video.requestFullscreen?.().catch(() => {});
    }
  };

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 96%', 'start 18%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 28,
    mass: 0.2,
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.74, 1]);
  const borderRadius = useTransform(smoothProgress, [0, 1], [32, 22]);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="demo"
      ref={stageRef}
      className="video-stage"
      aria-labelledby="video-stage-heading"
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
                    borderRadius,
                  }
            }
          >
            <div className="video-stage__header">
              <h2 id="video-stage-heading" className="video-stage__title">
                See UniMate in motion.
              </h2>
              <p className="video-stage__subtitle">
                Native Rust desktop and WebAssembly walkthrough recorded directly from the app.
              </p>
            </div>

            {hasVideo ? (
              <div className="video-stage__player">
                <div className="video-stage__screen">
                  <video
                    ref={videoRef}
                    className="video-stage__video"
                    src={DEMO_VIDEO_SRC}
                    autoPlay={!shouldPause}
                    muted={isMuted}
                    loop
                    playsInline
                    preload="metadata"
                    poster="./screenshots/home.png"
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onLoadedData={tryPlay}
                    onClick={togglePlay}
                  />
                </div>

                <div className="video-stage__controls" role="group" aria-label="Video controls">
                  <button
                    type="button"
                    className="video-stage__ctrl-btn"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause walkthrough video' : 'Play walkthrough video'}
                  >
                    {isPlaying ? (
                      <Pause size={15} aria-hidden="true" />
                    ) : (
                      <Play size={15} aria-hidden="true" />
                    )}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>

                  <label className="video-stage__scrubber">
                    <span className="sr-only">Seek video timeline</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={0.5}
                      value={progressPct}
                      onChange={(e) => handleSeek(Number(e.target.value))}
                      className="video-stage__range"
                    />
                  </label>

                  <span className="video-stage__time tabular-nums">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>

                  <button
                    type="button"
                    className="video-stage__ctrl-icon"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  >
                    {isMuted ? (
                      <VolumeX size={16} aria-hidden="true" />
                    ) : (
                      <Volume2 size={16} aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    className="video-stage__ctrl-icon"
                    onClick={handleFullscreen}
                    aria-label="Toggle fullscreen video"
                  >
                    <Maximize size={15} aria-hidden="true" />
                  </button>
                </div>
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
