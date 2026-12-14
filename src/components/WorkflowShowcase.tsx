import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { WORKFLOW_SHOTS } from '../data/unimate';

export function WorkflowShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const activeShot = WORKFLOW_SHOTS[activeIndex];

  // Eagerly preload all 8 screenshots so tab switches are instant with zero blank frames
  useEffect(() => {
    WORKFLOW_SHOTS.forEach((shot) => {
      const img = new Image();
      img.src = shot.image;
    });
  }, []);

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

        <div className="workspace-split">
          <div className="workspace-rail" role="tablist" aria-label="UniMate product screens">
            {WORKFLOW_SHOTS.map((shot, idx) => {
              const selected = idx === activeIndex;
              const tintClass =
                selected && shot.tint !== 'white' ? ` workspace-item--${shot.tint}` : '';

              return (
                <div
                  key={shot.id}
                  className={`workspace-item${selected ? ' workspace-item--active' : ''}${tintClass}`}
                >
                  <button
                    type="button"
                    role="tab"
                    id={`tab-${shot.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${shot.id}`}
                    className="workspace-item__trigger"
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="workspace-item__num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="workspace-item__name">{shot.label}</span>
                  </button>

                  <AnimatePresence initial={false}>
                    {selected && (
                      <motion.div
                        key={`detail-${shot.id}`}
                        className="workspace-item__body"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="workspace-item__title serif">{shot.title}</p>
                        <p className="workspace-item__summary">{shot.summary}</p>
                        <ul className="workspace-item__list">
                          {shot.highlights.map((point) => (
                            <li key={point} className="workspace-item__point">
                              <Check size={14} className="tour-info__icon" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div
            className="workspace-stage"
            role="tabpanel"
            id={`panel-${activeShot.id}`}
            aria-labelledby={`tab-${activeShot.id}`}
          >
            <div className="workspace-frame">
              <AnimatePresence mode="wait">
                <motion.button
                  key={activeShot.id}
                  type="button"
                  className="workspace-frame__btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Inspect ${activeShot.label} screenshot full size`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={activeShot.image}
                    alt={activeShot.alt}
                    className="workspace-frame__img"
                    decoding="async"
                  />
                  <span className="tour-preview__zoom">
                    <Maximize2 size={13} aria-hidden="true" />
                    <span>Full view</span>
                  </span>
                </motion.button>
              </AnimatePresence>

              <div className="workspace-frame__bar">
                <div className="workspace-frame__meta">
                  <span className="pill pill--sage">{activeShot.label}</span>
                  <span className="workspace-frame__caption">{activeShot.detail}</span>
                </div>

                <div className="tour-info__arrows">
                  <span className="tour-info__counter">
                    {activeIndex + 1} / {WORKFLOW_SHOTS.length}
                  </span>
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
          </div>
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
