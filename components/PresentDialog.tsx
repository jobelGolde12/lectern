"use client";

import { useEffect, useRef, useState } from "react";
import { SlideView } from "@/components/SlideView";
import type { Deck } from "@/lib/deck";

interface PresentDialogProps {
  open: boolean;
  deck: Deck;
  onClose: (index: number) => void;
}

export function PresentDialog({ open, deck, onClose }: PresentDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const indexRef = useRef(deck.current);
  const [index, setIndex] = useState(deck.current);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setIndex(deck.current);
      indexRef.current = deck.current;
      dialog.showModal();
      document.documentElement.classList.add("modal-open");
      nextRef.current?.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, deck.current]);

  function go(delta: number) {
    setIndex(current => {
      const next = Math.min(deck.slides.length - 1, Math.max(0, current + delta));
      indexRef.current = next;
      return next;
    });
  }

  const slide = deck.slides[index] ?? deck.slides[0];

  return (
    <dialog
      className="present"
      id="present-dialog"
      aria-label="Presentation view"
      ref={dialogRef}
      onClose={() => {
        document.documentElement.classList.remove("modal-open");
        onClose(indexRef.current);
      }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        } else if (event.key === "ArrowRight" || event.key === " ") {
          event.preventDefault();
          go(1);
        }
      }}
      onClick={event => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <div className="present-grid">
        <div className="present-slide-wrap">
          <div>
            <SlideView slide={slide} index={index} deck={deck} />
          </div>
        </div>
        <div className="present-bar">
          <button type="button" id="present-prev" aria-label="Previous slide" disabled={index === 0} onClick={() => go(-1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
          </button>
          <span className="present-count" id="present-count">{index + 1} / {deck.slides.length}</span>
          <button type="button" id="present-next" aria-label="Next slide" ref={nextRef} disabled={index === deck.slides.length - 1} onClick={() => go(1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
          </button>
          <span className="present-divider" aria-hidden="true"></span>
          <button className="present-exit" type="button" id="present-exit" onClick={() => dialogRef.current?.close()}>
            Exit presentation <kbd>Esc</kbd>
          </button>
        </div>
      </div>
    </dialog>
  );
}
