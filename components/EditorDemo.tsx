"use client";

import { useEffect, useRef, useState } from "react";
import { LAYOUTS, THEMES, type LayoutId } from "@/lib/deck";
import { SlideView } from "@/components/SlideView";
import { apiEnabled } from "@/lib/api";
import type { DeckController } from "@/components/useDeck";

function Lines({ x, ys, widths = [15, 13, 14] }: { x: number; ys: number[]; widths?: number[] }) {
  return (
    <>
      {ys.map((y, index) => (
        <rect key={y} x={x} y={y} width={widths[index] || widths[0]} height="1.5" fill="#BAB5AA" />
      ))}
    </>
  );
}

function LayoutIcon({ id }: { id: LayoutId }) {
  const base = <rect x=".5" y=".5" width="47" height="25" rx="1.6" fill="#FBFAF7" stroke="#D6D2C8" />;
  let inner: React.ReactNode = null;
  if (id === "image-right") {
    inner = (
      <>
        {base}
        <rect x="27" y=".5" width="20.5" height="25" fill="#C8D0C2" />
        <rect x="5" y="7" width="17" height="3.2" rx=".6" fill="#4A4843" />
        <Lines x={5} ys={[13, 16.5, 20]} />
      </>
    );
  } else if (id === "image-left") {
    inner = (
      <>
        {base}
        <rect x=".5" y=".5" width="20.5" height="25" fill="#C8D0C2" />
        <rect x="26" y="7" width="16" height="3.2" rx=".6" fill="#4A4843" />
        <Lines x={26} ys={[13, 16.5, 20]} widths={[14, 12, 13]} />
      </>
    );
  } else if (id === "two-column") {
    inner = (
      <>
        {base}
        <rect x="5" y="6.5" width="19" height="3.2" rx=".6" fill="#4A4843" />
        <Lines x={5} ys={[13, 16.5, 20]} />
        <Lines x={26} ys={[13, 16.5, 20]} widths={[14, 12, 13]} />
        <path d="M24 11v12" stroke="#E1DDD4" strokeWidth="1" />
      </>
    );
  } else {
    inner = (
      <>
        {base}
        <rect x="8" y="6.5" width="26" height="3.2" rx=".6" fill="#4A4843" />
        <rect x="8" y="13" width="32" height="1.5" fill="#BAB5AA" />
        <rect x="8" y="16.5" width="27" height="1.5" fill="#BAB5AA" />
        <rect x="8" y="20" width="30" height="1.5" fill="#BAB5AA" />
      </>
    );
  }
  return (
    <svg viewBox="0 0 48 26" aria-hidden="true">
      {inner}
    </svg>
  );
}

interface EditorDemoProps {
  controller: DeckController;
  onPresent: () => void;
  onExport: () => void;
}

export function EditorDemo({ controller, onPresent, onExport }: EditorDemoProps) {
  const { deck, currentSlide } = controller;
  const [askValue, setAskValue] = useState("");
  const notesRef = useRef<HTMLTextAreaElement | null>(null);
  const stripRef = useRef<HTMLOListElement | null>(null);
  const theme = THEMES[deck.theme];

  useEffect(() => {
    const strip = stripRef.current;
    const active = strip?.querySelector<HTMLElement>(".thumb.is-active");
    if (!strip || !active) return;
    if (strip.scrollWidth > strip.clientWidth + 4) {
      strip.scrollTo({ left: Math.max(0, active.offsetLeft - 12), behavior: "smooth" });
    } else if (strip.scrollHeight > strip.clientHeight + 4) {
      strip.scrollTo({ top: Math.max(0, active.offsetTop - 12), behavior: "smooth" });
    }
  }, [deck.current]);

  useEffect(() => {
    const notes = notesRef.current;
    if (!notes) return;
    notes.style.height = "auto";
    const next = Math.min(168, Math.max(74, notes.scrollHeight + 2));
    notes.style.height = `${next}px`;
  }, [deck.current, currentSlide.notes]);

  return (
    <div className="demo-shell" id="make" aria-label="Interactive editor demo">
      <div className="demo-top">
        <div className="demo-title-wrap">
          <strong id="demo-title">{deck.title}</strong>
          <span className="save-state" id="save-state">
            Saved {controller.saveLabel}
          </span>
        </div>
        <div className="demo-actions">
          <button
            className="demo-btn"
            id="undo-btn"
            type="button"
            aria-label="Undo last change"
            disabled={controller.undoStack.length === 0}
            onClick={controller.undo}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3 2 6l3 3M2.5 6H9a4 4 0 0 1 0 8H6" /></svg>
            <span className="demo-btn-label">Undo</span>
          </button>
          <button
            className="demo-btn"
            id="theme-btn"
            type="button"
            aria-label={`Change theme. Current theme: ${theme.name}`}
            title="Change theme"
            onClick={controller.cycleTheme}
          >
            <span className="theme-dot" id="theme-dot" aria-hidden="true" style={{ background: theme.swatch }} />
            <span>
              Theme · <span id="theme-btn-label">{theme.name}</span>
            </span>
          </button>
          <button className="demo-btn" id="present-btn" type="button" onClick={onPresent}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5 12 8l-7 4.5z" /></svg>
            <span className="demo-btn-label">Present</span>
          </button>
          <button className="demo-btn demo-btn-primary" id="export-btn" type="button" onClick={onExport}>
            Export
          </button>
        </div>
      </div>

      <div className="demo-body">
        <ol className="slide-strip" id="slide-strip" aria-label="Slides" ref={stripRef}>
          {deck.slides.map((slide, index) => (
            <li key={index} style={{ display: "contents" }}>
              <button
                className={`thumb${index === deck.current ? " is-active" : ""}`}
                type="button"
                data-index={index}
                aria-label={`Slide ${index + 1} of ${deck.slides.length}: ${slide.title}`}
                aria-current={index === deck.current ? "true" : undefined}
                onClick={() => controller.goToSlide(index)}
              >
                <span className="thumb-num">{index + 1}</span>
                <span className="thumb-canvas">
                  <SlideView slide={slide} index={index} deck={deck} />
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="stage">
          <div className="slide-frame" id="slide-frame">
            <SlideView slide={currentSlide} index={deck.current} deck={deck} main />
          </div>

          <form
            className="ask-form"
            id="ask-form"
            noValidate
            onSubmit={event => {
              event.preventDefault();
              if (controller.ask(askValue)) setAskValue("");
            }}
          >
            <label className="sr-only" htmlFor="ask-input">Ask for a change to this slide</label>
            <input
              id="ask-input"
              type="text"
              maxLength={120}
              autoComplete="off"
              placeholder="Ask for a change to this slide"
              value={askValue}
              onChange={event => {
                setAskValue(event.target.value);
                if (controller.askStatus.warn) controller.resetAskStatus();
              }}
            />
            <button type="submit">Apply</button>
          </form>
          <p className={`ask-status${controller.askStatus.warn ? " is-warn" : ""}`} id="ask-status" aria-live="polite">
            {controller.askStatus.text}
          </p>
        </div>

        <aside className="inspector" aria-label="Slide options">
          <div className="inspector-block">
            <div className="inspector-heading">
              <h3>Layout</h3>
              <span id="slide-position">
                {deck.current + 1} / {deck.slides.length}
              </span>
            </div>
            <div className="layout-grid" id="layout-grid" role="group" aria-label="Slide layout">
              {LAYOUTS.map(layout => (
                <button
                  key={layout.id}
                  className="layout-btn"
                  type="button"
                  data-layout={layout.id}
                  aria-pressed={currentSlide.layout === layout.id}
                  onClick={() => controller.setLayout(layout.id)}
                >
                  <LayoutIcon id={layout.id} />
                  <span>{layout.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="inspector-block">
            <h3>Writing</h3>
            <div className="writing-row">
              <button className="writing-btn" type="button" data-writing="shorten" onClick={() => controller.rewrite("shorten")}>
                Shorten
              </button>
              <button className="writing-btn" type="button" data-writing="formal" onClick={() => controller.rewrite("formal")}>
                Make formal
              </button>
              <button className="writing-btn" type="button" data-writing="simplify" onClick={() => controller.rewrite("simplify")}>
                Simplify
              </button>
            </div>
          </div>
          <div className="inspector-block">
            <div className="inspector-heading">
              <label className="inspector-label" htmlFor="notes-input">Speaker notes</label>
            </div>
            <textarea
              id="notes-input"
              ref={notesRef}
              rows={4}
              maxLength={500}
              placeholder="Notes for the presenter…"
              value={currentSlide.notes || ""}
              onChange={event => controller.changeNotes(event.target.value)}
              onFocus={controller.focusNotes}
              onBlur={controller.blurNotes}
            />
          </div>
        </aside>
      </div>

      <div className="demo-foot">
        <span className="demo-foot-keys">
          <kbd>←</kbd><kbd>→</kbd> browse slides
        </span>
        <span className="demo-foot-note">
          {apiEnabled ? "Edits stay in this browser. Only a new topic goes to the API." : "Nothing is uploaded."}
        </span>
        <button className="reset-btn" id="reset-demo" type="button" onClick={controller.resetDemo}>
          Reset demo
        </button>
      </div>
    </div>
  );
}
