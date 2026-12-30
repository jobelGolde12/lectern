"use client";

import { useEffect, useRef, useState } from "react";
import { THEMES, createDeck, type Deck, type PresetKey } from "@/lib/deck";
import { fetchOutline, fetchSlides } from "@/lib/api";

export interface OutlineRequest {
  prompt: string;
  preset: PresetKey | null;
  id: number;
}

interface OutlineDialogProps {
  request: OutlineRequest | null;
  onClose: () => void;
  onComplete: (deck: Deck) => void;
}

type Stage = "outline" | "generation";

interface GenRow {
  title: string;
  status: "idle" | "active" | "done";
}

const LEDE_DEFAULT = "Rename a slide or change the order. Nothing becomes a slide until you approve it.";

function lockScroll() {
  document.documentElement.classList.add("modal-open");
}

export function OutlineDialog({ request, onClose, onComplete }: OutlineDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const token = useRef(0);
  const generatingRef = useRef(false);
  const editedRef = useRef(false);
  const genAbort = useRef<AbortController | null>(null);

  const [pendingDeck, setPendingDeck] = useState<Deck | null>(null);
  const [stage, setStage] = useState<Stage>("outline");
  const [lede, setLede] = useState(LEDE_DEFAULT);
  const [ledeError, setLedeError] = useState(false);
  const [rows, setRows] = useState<GenRow[]>([]);
  const [progress, setProgress] = useState(0);
  const [genStep, setGenStep] = useState("Starting from your approved outline.");
  const [genTitle, setGenTitle] = useState("Writing your slides…");

  function clearTimers() {
    timers.current.forEach(timer => clearTimeout(timer));
    timers.current = [];
  }

  function resetGeneration() {
    token.current += 1;
    clearTimers();
    genAbort.current?.abort();
    genAbort.current = null;
    generatingRef.current = false;
    setStage("outline");
    setProgress(0);
    setRows([]);
  }

  useEffect(() => {
    if (!request) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const deck = createDeck(request.prompt, request.preset);
    setPendingDeck(deck);
    editedRef.current = false;
    setStage("outline");
    setLede(LEDE_DEFAULT);
    setLedeError(false);
    setRows([]);
    setProgress(0);
    setGenStep("Starting from your approved outline.");
    setGenTitle("Writing your slides…");
    if (!dialog.open) {
      dialog.showModal();
      lockScroll();
    }
    const timer = setTimeout(() => {
      const first = listRef.current?.querySelector<HTMLInputElement>("input");
      first?.focus();
    }, 50);

    const abort = new AbortController();
    let cancelled = false;
    fetchOutline(request.prompt, request.preset, abort.signal).then(outline => {
      if (!outline || cancelled || editedRef.current) return;
      setPendingDeck(current => {
        if (!current) return current;
        const slides = outline.titles.map((title, index) => {
          const template = current.slides[index];
          return template
            ? { ...template, title }
            : { layout: "two-column" as const, kicker: "", title, bullets: ["Add your first point"], notes: "" };
        });
        const theme = outline.theme && THEMES[outline.theme as keyof typeof THEMES] ? (outline.theme as Deck["theme"]) : current.theme;
        return { ...current, title: outline.title, theme, slides };
      });
    });

    return () => {
      cancelled = true;
      abort.abort();
      clearTimeout(timer);
    };
  }, [request]);

  useEffect(() => () => clearTimers(), []);

  function close() {
    resetGeneration();
    dialogRef.current?.close();
  }

  function cancelGeneration(restoreOutline: boolean) {
    resetGeneration();
    if (restoreOutline) {
      const first = listRef.current?.querySelector<HTMLInputElement>("input");
      first?.focus({ preventScroll: true });
    }
  }

  function applyGenerated(target: Deck, generated: Awaited<ReturnType<typeof fetchSlides>>): Deck {
    if (!generated) return target;
    const slides = target.slides.map((slide, index) => {
      const next = generated.slides[index];
      if (!next) return slide;
      return {
        ...slide,
        title: next.title || slide.title,
        kicker: next.kicker || slide.kicker,
        layout: next.layout,
        bullets: next.bullets.length ? next.bullets : slide.bullets,
        notes: next.notes || slide.notes,
      };
    });
    return {
      ...target,
      title: generated.title || target.title,
      theme: generated.theme && THEMES[generated.theme] ? generated.theme : target.theme,
      slides,
    };
  }

  function startGeneration(target: Deck) {
    generatingRef.current = true;
    token.current += 1;
    const run = token.current;
    const count = target.slides.length;
    setStage("generation");
    setGenTitle("Writing your slides…");
    setGenStep("Starting from your approved outline.");
    setProgress(0);
    setRows(target.slides.map(slide => ({ title: slide.title, status: "idle" })));

    genAbort.current?.abort();
    const controller = new AbortController();
    genAbort.current = controller;
    const preset: PresetKey | null =
      target.key === "climate" || target.key === "pitch" || target.key === "workshop" ? target.key : null;
    const generatedPromise = fetchSlides(
      target.prompt,
      preset,
      target.slides.map(slide => slide.title),
      target.theme,
      controller.signal,
    );

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepDelay = reduceMotion ? 60 : 320;
    const finalDelay = reduceMotion ? 120 : 420;

    target.slides.forEach((slide, index) => {
      timers.current.push(setTimeout(() => {
        if (run !== token.current) return;
        setRows(current => current.map((row, rowIndex) => ({
          ...row,
          status: rowIndex < index ? "done" : rowIndex === index ? "active" : "idle",
        })));
        setGenStep(`Writing slide ${index + 1} of ${count}: ${slide.title}`);
        setProgress(Math.round((index / count) * 100));
      }, index * stepDelay));
    });

    timers.current.push(setTimeout(async () => {
      if (run !== token.current) return;
      setRows(current => current.map(row => ({ ...row, status: "done" })));
      setProgress(100);
      setGenStep("Done. Opening your deck…");
      setGenTitle("Your deck is ready.");
      const generated = await generatedPromise;
      if (run !== token.current) return;
      const finished = applyGenerated(target, generated);
      timers.current.push(setTimeout(() => {
        if (run !== token.current) return;
        generatingRef.current = false;
        genAbort.current = null;
        clearTimers();
        onComplete(finished);
        dialogRef.current?.close();
      }, finalDelay));
    }, count * stepDelay));
  }

  function move(index: number, direction: number) {
    if (!pendingDeck) return;
    const target = index + direction;
    if (target < 0 || target >= pendingDeck.slides.length) return;
    const slides = [...pendingDeck.slides];
    const [moved] = slides.splice(index, 1);
    slides.splice(target, 0, moved);
    setPendingDeck({ ...pendingDeck, slides });
    const action = direction === -1 ? "up" : "down";
    requestAnimationFrame(() => {
      const button = listRef.current?.querySelector<HTMLButtonElement>(`[data-move="${action}"][data-index="${target}"]`);
      if (button && !button.disabled) button.focus();
    });
  }

  return (
    <dialog
      className="modal"
      id="outline-dialog"
      aria-labelledby="outline-title"
      ref={dialogRef}
      onClose={() => {
        resetGeneration();
        document.documentElement.classList.remove("modal-open");
        onClose();
      }}
      onCancel={event => {
        if (generatingRef.current) {
          event.preventDefault();
          cancelGeneration(true);
        }
      }}
      onClick={event => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="modal-card modal-card-outline">
        <div className="modal-top">
          <p className="eyebrow" id="outline-eyebrow">{stage === "generation" ? "Building" : "Outline"}</p>
          <button className="modal-close" type="button" aria-label="Close outline" onClick={close}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 3.5 9 9M12.5 3.5l-9 9" /></svg>
          </button>
        </div>

        <div id="outline-stage" hidden={stage === "generation"}>
          <h2 className="modal-title" id="outline-title">Here’s the shape of your deck.</h2>
          <p className="modal-lede" id="outline-lede" style={ledeError ? { color: "var(--accent-deep)" } : undefined}>
            {lede}
          </p>
          <form
            id="outline-form"
            noValidate
            onSubmit={event => {
              event.preventDefault();
              if (!pendingDeck) return;
              const emptyIndex = pendingDeck.slides.findIndex(slide => !slide.title.trim());
              if (emptyIndex !== -1) {
                setLede("Every slide needs a title before we can build it");
                setLedeError(true);
                const input = listRef.current?.querySelector<HTMLInputElement>(`[data-outline-index="${emptyIndex}"]`);
                input?.focus();
                return;
              }
              const trimmed: Deck = {
                ...pendingDeck,
                slides: pendingDeck.slides.map(slide => ({ ...slide, title: slide.title.trim().replace(/\s+/g, " ") })),
              };
              setPendingDeck(trimmed);
              startGeneration(trimmed);
            }}
          >
            <ol className="outline-list" id="outline-list" ref={listRef}>
              {(pendingDeck?.slides ?? []).map((slide, index) => (
                <li className="outline-row" key={index}>
                  <span className="outline-row-num">{String(index + 1).padStart(2, "0")}</span>
                  <input
                    type="text"
                    maxLength={64}
                    value={slide.title}
                    data-outline-index={index}
                    aria-label={`Title for slide ${index + 1}`}
                    autoComplete="off"
                    spellCheck={false}
                    onChange={event => {
                      const value = event.target.value;
                      editedRef.current = true;
                      setPendingDeck(current => current && {
                        ...current,
                        slides: current.slides.map((item, itemIndex) => (itemIndex === index ? { ...item, title: value } : item)),
                      });
                      if (ledeError) {
                        setLede(LEDE_DEFAULT);
                        setLedeError(false);
                      }
                    }}
                  />
                  <span className="outline-move">
                    <button
                      type="button"
                      data-move="up"
                      data-index={index}
                      aria-label={`Move slide ${index + 1} up`}
                      disabled={index === 0}
                      onClick={() => move(index, -1)}
                    >
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 10l5-5 5 5" /></svg>
                    </button>
                    <button
                      type="button"
                      data-move="down"
                      data-index={index}
                      aria-label={`Move slide ${index + 1} down`}
                      disabled={index === (pendingDeck?.slides.length ?? 1) - 1}
                      onClick={() => move(index, 1)}
                    >
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
                    </button>
                  </span>
                </li>
              ))}
            </ol>
            <div className="modal-actions">
              <button className="btn btn-quiet" type="button" id="outline-back" onClick={close}>Back</button>
              <span className="modal-note">
                {pendingDeck?.slides.length ?? 5} slides · about {Math.max(10, (pendingDeck?.slides.length ?? 5) * 3)} seconds
              </span>
              <button className="btn btn-ink" type="submit" id="generate-btn">
                Generate slides <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </button>
            </div>
          </form>
        </div>

        <div id="generation-stage" hidden={stage === "outline"}>
          <h2 className="modal-title" id="generation-title" tabIndex={-1}>{genTitle}</h2>
          <p className="modal-lede" id="generation-step" aria-live="polite">{genStep}</p>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Generating slides"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            id="progress-track"
          >
            <span id="progress-bar" style={{ width: `${progress}%` }}></span>
          </div>
          <ol className="generation-list" id="generation-list">
            {rows.map((row, index) => (
              <li className={`generation-row${row.status === "done" ? " is-done" : row.status === "active" ? " is-active" : ""}`} key={index}>
                <span className="gen-mark" aria-hidden="true">
                  {row.status === "done" ? "✓" : row.status === "active" ? String(index + 1).padStart(2, "0") : ""}
                </span>
                <span className="gen-title">{row.title}</span>
                <span className="gen-count">Slide {index + 1} / {rows.length}</span>
              </li>
            ))}
          </ol>
          <div className="modal-actions">
            <span className="modal-note">Your outline is saved. Failed slides never use a credit.</span>
            <button className="btn btn-quiet" type="button" id="cancel-generation" onClick={() => cancelGeneration(true)}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
