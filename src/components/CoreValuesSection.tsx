import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Lock, ShieldCheck, Timer } from 'lucide-react';

interface CoreValuesSectionProps {
  motionPaused: boolean;
}

interface StoryBeat {
  id: string;
  title: string;
  body: string;
  detail: string;
  tint: 'sage' | 'sand' | 'terracotta';
  reverse?: boolean;
  midImage: string;
  midAlt: string;
  nearImage: string;
  nearAlt: string;
  nearCaption: string;
}

const STORY_BEATS: StoryBeat[] = [
  {
    id: 'study-tables',
    title: 'Co-work at live Study Tables.',
    body: 'Sit down at Silent Co-Work or Open-to-Pair desks with classmates on your campus. Share a sprint checklist, keep the desk chat focused, and leave with zero leftover clutter when the timer ends.',
    detail: 'Ephemeral sessions expire automatically once the sprint finishes.',
    tint: 'sage',
    midImage: './screenshots/study-table.png',
    midAlt: 'UniMate Study Table view displaying active co-working desks',
    nearImage: './screenshots/messages.png',
    nearAlt: 'UniMate split-pane direct messages pushed over Server-Sent Events',
    nearCaption: 'Instant SSE desk & DM push',
  },
  {
    id: 'unblock-sprints',
    title: 'Unblock bugs in 15 minutes.',
    body: 'Post what you are building, what broke, and a short snippet. Wave routing sends calm opt-in pings to verified classmates who actually know the stack, with helper caps that prevent notification fatigue.',
    detail: 'Search verified peers by branch, year, or skill while keeping private fields hidden.',
    tint: 'sand',
    reverse: true,
    midImage: './screenshots/unblock.png',
    midAlt: 'UniMate 15-minute Unblock Cards debugging queue',
    nearImage: './screenshots/directory.png',
    nearAlt: 'UniMate College Directory search listing verified classmates',
    nearCaption: 'Verified campus directory',
  },
  {
    id: 'ship-proof',
    title: 'Ship together with peer proof.',
    body: 'Recruit hackathon and research teammates into private Ship Rooms with shared milestones. Earned skill badges on your Campus Card require completed Unblock sprints or mutually confirmed shipped builds.',
    detail: 'Anti-gaming vouch limits keep every verified badge grounded in real collaboration.',
    tint: 'terracotta',
    midImage: './screenshots/teams.png',
    midAlt: 'UniMate Teams and Projects recruitment board',
    nearImage: './screenshots/campus-card.png',
    nearAlt: 'UniMate My Campus Card showing verified skills and shipped ledger',
    nearCaption: 'Proof-backed Campus Card',
  },
];

const TRUST_GUARANTEES = [
  {
    icon: Lock,
    title: 'Locked to your college domain',
    body: 'Sign in with a .edu, .edu.in, or .ac.in OTP. Every query enforces your campus domain so cross-campus accounts cannot view or probe your profile.',
  },
  {
    icon: ShieldCheck,
    title: 'Human-only, zero AI training',
    body: 'Your direct messages, Study Table chats, code snippets, and Ship Room notes are never sent to external AI APIs or used to train models.',
  },
  {
    icon: Timer,
    title: 'Ephemeral by default',
    body: 'Unreported Study Table desks and 15-minute Unblock scratchpads delete automatically when the timer expires. Revoke all sessions anytime.',
  },
];

function ParallaxStoryBeat({
  beat,
  disableMotion,
}: {
  beat: StoryBeat;
  disableMotion: boolean;
}) {
  const rowRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  // 3 distinct depth speeds (fallback / progressive enhancement alongside CSS view-timeline)
  const farY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const midY = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const nearY = useTransform(scrollYProgress, [0, 1], [68, -76]);

  return (
    <article
      ref={rowRef}
      className={`parallax-beat${beat.reverse ? ' parallax-beat--reverse' : ''}`}
      aria-labelledby={`beat-${beat.id}`}
    >
      <div className="parallax-beat__copy">
        <h3 id={`beat-${beat.id}`} className="parallax-beat__title">
          {beat.title}
        </h3>
        <p className="parallax-beat__body">{beat.body}</p>
        <p className="parallax-beat__detail">{beat.detail}</p>
      </div>

      <div className={`parallax-stage parallax-stage--${beat.tint}`}>
        {/* Plane 1: z-far architectural backing plate */}
        <motion.div
          className={`parallax-layer parallax-layer--far parallax-layer--${beat.tint}`}
          aria-hidden="true"
          style={disableMotion ? undefined : { y: farY }}
        />

        {/* Plane 2: z-mid primary real screenshot */}
        <motion.div
          className="parallax-layer parallax-layer--mid"
          style={disableMotion ? undefined : { y: midY }}
        >
          <img
            src={beat.midImage}
            alt={beat.midAlt}
            className="parallax-layer__img"
            loading="lazy"
            decoding="async"
          />
        </motion.div>

        {/* Plane 3: z-near foreground detail card moving ~2x faster */}
        <motion.figure
          className="parallax-layer parallax-layer--near"
          style={disableMotion ? undefined : { y: nearY }}
        >
          <div className={`parallax-near-card parallax-near-card--${beat.tint}`}>
            <img
              src={beat.nearImage}
              alt={beat.nearAlt}
              className="parallax-near-card__img"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="parallax-near-card__caption">{beat.nearCaption}</figcaption>
          </div>
        </motion.figure>
      </div>
    </article>
  );
}

export function CoreValuesSection({ motionPaused }: CoreValuesSectionProps) {
  const prefersReduced = useReducedMotion();
  const disableMotion = motionPaused || Boolean(prefersReduced);

  return (
    <section id="values" className="section campus-story" aria-labelledby="values-heading">
      <div className="container">
        <div className="section__header section__header--left">
          <h2 id="values-heading" className="section__title">
            Built for how campus teams actually work.
          </h2>
          <p className="section__subtitle">
            Every workflow runs inside your verified institutional domain with native Rust speed
            and zero third-party AI surveillance.
          </p>
        </div>

        <div className="parallax-story-list">
          {STORY_BEATS.map((beat) => (
            <ParallaxStoryBeat key={beat.id} beat={beat} disableMotion={disableMotion} />
          ))}
        </div>

        <div className="trust-strip" aria-label="Privacy and verification guarantees">
          <div className="trust-strip__grid">
            {TRUST_GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="trust-strip__item">
                  <Icon size={20} aria-hidden="true" className="trust-strip__icon" />
                  <h3 className="trust-strip__title">{item.title}</h3>
                  <p className="trust-strip__body">{item.body}</p>
                </div>
              );
            })}
          </div>

          <div className="trust-strip__footer">
            <a href="./terms.html#no-ai" className="btn btn--sm">
              <span>Read the Zero-AI Pledge and Terms</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
