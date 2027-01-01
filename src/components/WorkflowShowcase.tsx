import { type CSSProperties, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { WORKFLOW_SHOTS } from '../data/unimate';

export function WorkflowShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);

  const activeShot = WORKFLOW_SHOTS[activeIndex];
  const total = WORKFLOW_SHOTS.length;

  // Preload all 8 screenshots on mount so deck switching is immediate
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
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      handlePrev();
    }
  };

  const isPointerOutsideDialog = (clientX: number, clientY: number, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  };

  return (
    <section
      id="workflows"
      className="section workspace-section"
      aria-labelledby="workflows-heading"
    >
      <div className="container container--wide">
        <div className="section__header section__header--left">
          <h2 id="workflows-heading" className="section__title">
            Inside the workspace.
          </h2>
          <p className="section__subtitle">
            Native Rune desktop and WebAssembly web clients share the same layout, palette, and
            real-time SSE contract. Select any screen to flip through the deck.
          </p>
        </div>

        {/* Mobile/Tablet horizontal pill tabs */}
        <div
          className="workspace-mobile-tabs"
          role="tablist"
          aria-label="Workspace screens"
          onKeyDown={handleKeyDown}
        >
          {WORKFLOW_SHOTS.map((shot, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${shot.id}`}
                className={`workspace-mobile-tab${selected ? ' workspace-mobile-tab--active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                {shot.label}
              </button>
            );
          })}
        </div>

        <div className="workspace-mobile-summary" aria-live="polite">
          <p className="workspace-mobile-summary__title serif">{activeShot.title}</p>
          <p className="workspace-mobile-summary__text">{activeShot.summary}</p>
        </div>

        <div className="workspace-split">
          <div
            className="workspace-rail"
            role="tablist"
            aria-label="UniMate product screens"
            onKeyDown={handleKeyDown}
          >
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
            <div className="workspace-stack" aria-label="Stacked screen preview">
              {WORKFLOW_SHOTS.map((shot, idx) => {
                const diff = idx - activeIndex;
                const absDiff = Math.abs(diff);
                const isFront = diff === 0;
                const isVisible = absDiff <= 3;

                let cardStyle: CSSProperties;
                if (isFront) {
                  cardStyle = {
                    transform: 'translate3d(-50%, 0, 0) scale(1)',
                    opacity: 1,
                    zIndex: 10,
                  };
                } else if (isVisible) {
                  const translateY = diff * 20;
                  const translateZ = -100 - absDiff * 50;
                  const rotateX = diff * 3;
                  const opacity = absDiff === 1 ? 0.8 : absDiff === 2 ? 0.45 : 0.2;
                  cardStyle = {
                    transform: `translate3d(-50%, ${translateY}px, ${translateZ}px) rotate3d(1, 0, 0, ${rotateX}deg) scale(0.95)`,
                    opacity,
                    zIndex: 10 - absDiff,
                  };
                } else {
                  const clamped = Math.sign(diff) * 4;
                  cardStyle = {
                    transform: `translate3d(-50%, ${clamped * 20}px, -300px) rotate3d(1, 0, 0, ${clamped * 3}deg) scale(0.95)`,
                    opacity: 0,
                    zIndex: 1,
                    pointerEvents: 'none',
                  };
                }

                return (
                  <div
                    key={shot.id}
                    className="workspace-stack__card"
                    data-active={isFront ? 'true' : undefined}
                    aria-hidden={!isFront}
                    style={cardStyle}
                  >
                    {isFront ? (
                      <button
                        type="button"
                        className="workspace-frame__btn"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`Inspect ${shot.label} screenshot full size`}
                      >
                        <img
                          src={shot.image}
                          alt={shot.alt}
                          className="workspace-frame__img"
                          decoding="async"
                        />
                        <span className="tour-preview__zoom">
                          <Maximize2 size={13} aria-hidden="true" />
                          <span>Full view</span>
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="workspace-frame__btn workspace-frame__btn--peek"
                        onClick={() => setActiveIndex(idx)}
                        tabIndex={-1}
                        aria-label={`Bring ${shot.label} to front`}
                      >
                        <img
                          src={shot.image}
                          alt=""
                          className="workspace-frame__img"
                          decoding="async"
                        />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="workspace-frame__bar workspace-frame__bar--deck">
              <p className="workspace-frame__caption">{activeShot.detail}</p>

              <div className="tour-info__arrows">
                <span className="tour-info__counter tabular-nums">
                  {activeIndex + 1} / {total}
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

      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-labelledby="lightbox-title"
        onClose={() => setLightboxOpen(false)}
        onPointerDown={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
          pressedOutsideRef.current = isPointerOutsideDialog(e.clientX, e.clientY, dialog);
        }}
        onPointerUp={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
          if (pressedOutsideRef.current && isPointerOutsideDialog(e.clientX, e.clientY, dialog)) {
            setLightboxOpen(false);
          }
          pressedOutsideRef.current = false;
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
            autoFocus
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
