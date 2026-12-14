import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { DEMO_VIDEO_SRC } from '../data/unimate';

export function VideoStage() {
  const hasVideo = DEMO_VIDEO_SRC.trim().length > 0;

  return (
    <section id="demo" className="video-stage" aria-label="Product walkthrough video">
      <div className="container container--wide">
        <motion.div
          className="video-stage__frame scroll-rise"
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {hasVideo ? (
            <video
              className="video-stage__video"
              src={DEMO_VIDEO_SRC}
              controls
              playsInline
              preload="metadata"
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
    </section>
  );
}
