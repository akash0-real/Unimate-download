import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { WORKFLOW_SHOTS } from '../data/unimate';

export function WorkflowShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const activeShot = WORKFLOW_SHOTS[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? WORKFLOW_SHOTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === WORKFLOW_SHOTS.length - 1 ? 0 : prev + 1));
  };

  const surfaceClass =
    activeShot.tint === 'white'
      ? 'surface-card'
      : `surface-card surface-card--${activeShot.tint}`;

  return (
    <section id="workflows" className="section" aria-labelledby="workflows-heading">
      <div className="container container--wide">
        <div className="section__header">
          <h2 id="workflows-heading" className="section__title">
            Inside the workspace.
          </h2>
          <p className="section__subtitle">
            Every view shares the same Editorial Brutalist design system across the native desktop
            app and mobile PWA.
          </p>
        </div>

        <div className="tour-tabs" role="tablist" aria-label="UniMate product screens">
          {WORKFLOW_SHOTS.map((shot, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                role="tab"
                id={`tab-${shot.id}`}
                aria-selected={selected}
                aria-controls={`panel-${shot.id}`}
                className={`tour-tab${selected ? ' tour-tab--active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                {selected && (
                  <motion.span
                    layoutId="active-workflow-pill"
                    className="tour-tab__bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="tour-tab__label">{shot.label}</span>
              </button>
            );
          })}
        </div>

        <div
          className="tour-stage"
          role="tabpanel"
          id={`panel-${activeShot.id}`}
          aria-labelledby={`tab-${activeShot.id}`}
        >
          <div className={`${surfaceClass} tour-info`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeShot.id}
                className="tour-info__top"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="pill pill--white">{activeShot.label}</span>
                <h3 className="tour-info__heading">{activeShot.title}</h3>
                <p className="tour-info__summary">{activeShot.summary}</p>
                <p className="tour-info__detail">{activeShot.detail}</p>

                <ul className="tour-info__list">
                  {activeShot.highlights.map((point) => (
                    <li key={point} className="tour-info__item">
                      <Check size={16} className="tour-info__icon" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="tour-info__nav">
              <span className="tour-info__counter">
                {activeIndex + 1} / {WORKFLOW_SHOTS.length}
              </span>
              <div className="tour-info__arrows">
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn--sm"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="tour-preview">
            <AnimatePresence mode="wait">
              <motion.button
                key={activeShot.id}
                type="button"
                className="tour-preview__btn"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Inspect ${activeShot.label} screenshot full size`}
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={activeShot.image}
                  alt={activeShot.alt}
                  className="tour-preview__img"
                  loading={activeIndex === 0 ? 'eager' : 'lazy'}
                />
                <span className="tour-preview__zoom">
                  <Maximize2 size={13} aria-hidden="true" />
                  <span>Full view</span>
                </span>
              </motion.button>
            </AnimatePresence>
          </div>
        </div>

        <div className="gallery-strip" aria-label="All screenshots">
          {WORKFLOW_SHOTS.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              className={`gallery-thumb${idx === activeIndex ? ' gallery-thumb--active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-current={idx === activeIndex ? 'true' : undefined}
            >
              <img
                src={shot.image}
                alt={shot.alt}
                className="gallery-thumb__img"
                loading="lazy"
              />
              <span className="gallery-thumb__label">{shot.label}</span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-labelledby="lightbox-title"
        onClose={() => setLightboxOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setLightboxOpen(false);
          }
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="lightbox-dialog__header">
          <h3 id="lightbox-title" className="lightbox-dialog__title serif">
            {activeShot.label} — {activeShot.title}
          </h3>
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full screen preview"
          >
            <X size={16} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>
        <div className="lightbox-dialog__body">
          <img
            src={activeShot.image}
            alt={activeShot.alt}
            className="lightbox-dialog__img"
          />
        </div>
      </dialog>
    </section>
  );
}
