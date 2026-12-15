import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { WORKFLOW_SHOTS } from '../data/unimate';

export function WorkflowShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const activeShot = WORKFLOW_SHOTS[activeIndex];

  // Preload all 8 screenshots on mount so tab switching is immediate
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
    <section
      id="workflows"
      className="section workspace-section"
      aria-labelledby="workflows-heading"
    >
      <div className="container container--wide">
        <div className="section__header">
          <h2 id="workflows-heading" className="section__title">
            Inside the workspace.
          </h2>
          <p className="section__subtitle">
            Native desktop and mobile PWA clients share the same layout, palette, and real-time SSE
            contract.
          </p>
        </div>

        <div className="workspace-split">
          <div className="workspace-rail" role="tablist" aria-label="UniMate product screens">
            {WORKFLOW_SHOTS.map((shot, idx) => {
              const selected = idx === activeIndex;
              const tintClass =
                selected && shot.tint !== 'surface' ? ` workspace-item--${shot.tint}` : '';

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
                    <span className="workspace-item__name">{shot.label}</span>
                  </button>

                  <div className="workspace-item__collapse" aria-hidden={!selected}>
                    <div className="workspace-item__collapse-inner">
                      <div className="workspace-item__body">
                        <p className="workspace-item__title serif">{shot.title}</p>
                        <p className="workspace-item__summary">{shot.summary}</p>
                      </div>
                    </div>
                  </div>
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
              <button
                type="button"
                className="workspace-frame__btn"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Inspect ${activeShot.label} screenshot full size`}
              >
                <img
                  key={activeShot.id}
                  src={activeShot.image}
                  alt={activeShot.alt}
                  className="workspace-frame__img"
                  decoding="async"
                />
                <span className="tour-preview__zoom">
                  <Maximize2 size={13} aria-hidden="true" />
                  <span>Full view</span>
                </span>
              </button>

              <div className="workspace-frame__bar">
                <p className="workspace-frame__caption">{activeShot.detail}</p>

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
            {activeShot.label}: {activeShot.title}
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
