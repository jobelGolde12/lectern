"use client";

import { useCallback, useEffect, useState } from "react";
import { Brand } from "@/components/Brand";
import { Composer } from "@/components/Composer";
import { EditorDemo } from "@/components/EditorDemo";
import { SlideView } from "@/components/SlideView";
import { OutlineDialog, type OutlineRequest } from "@/components/OutlineDialog";
import { ExportDialog } from "@/components/ExportDialog";
import { PresentDialog } from "@/components/PresentDialog";
import { useDeck } from "@/components/useDeck";
import { THEMES, type Deck, type PresetKey } from "@/lib/deck";

export function DashboardShell() {
  const controller = useDeck();
  const { deck, showToast } = controller;
  const [outlineRequest, setOutlineRequest] = useState<OutlineRequest | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [presentOpen, setPresentOpen] = useState(false);

  const focusPrompt = useCallback(() => {
    const form = document.getElementById("prompt-form");
    const input = document.getElementById("prompt-input");
    if (!form) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const y = form.getBoundingClientRect().top + window.scrollY - 92;
    window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
    setTimeout(() => input?.focus({ preventScroll: true }), reduce ? 0 : 360);
  }, []);

  const startOutline = useCallback((prompt: string, preset: PresetKey | null) => {
    setOutlineRequest({ prompt, preset, id: Date.now() });
  }, []);

  const completeOutline = useCallback((next: Deck) => {
    controller.loadDeck(next);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      document.getElementById("make")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      const thumb = document.querySelector<HTMLElement>(".thumb.is-active");
      thumb?.focus({ preventScroll: true });
      showToast("Your deck is ready to edit");
    }, 40);
  }, [controller, showToast]);

  const exitPresent = useCallback((index: number) => {
    setPresentOpen(false);
    controller.goToSlide(index);
  }, [controller]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = Boolean(target && (target.matches("input, textarea, select") || target.isContentEditable));
      if (typing || document.querySelector("dialog[open]")) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        controller.goToSlide(controller.deck.current - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        controller.goToSlide(controller.deck.current + 1);
      } else if (event.key === "F5") {
        event.preventDefault();
        setPresentOpen(true);
      } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
        const shell = document.getElementById("make");
        if (shell && shell.contains(document.activeElement)) {
          event.preventDefault();
          controller.undo();
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [controller]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header" id="top">
        <div className="container header-inner">
          <Brand href="/" />
          <nav className="site-nav dash-nav" aria-label="Dashboard">
            <a href="/">
              <span className="dash-nav-long">Back to the site</span>
              <span className="dash-nav-short">Site</span>
            </a>
            <a className="header-cta" href="#prompt-form" onClick={event => { event.preventDefault(); focusPrompt(); }}>
              New deck
            </a>
          </nav>
        </div>
      </header>

      <main id="main" className="dash">
        <div className="container">
          <header className="dash-head">
            <p className="eyebrow">Dashboard</p>
            <h1 className="display dash-title">Your deck workspace</h1>
            <p className="dash-lede">
              Start with a topic, approve the outline, then edit the slides, present them, or export a PowerPoint file.
              The deck stays in this browser.
            </p>
          </header>

          <div className="dash-start">
            <Composer onStart={startOutline} />
          </div>

          <div className="dash-editor">
            <div className="demo-caption">
              <span className="demo-flag">
                <span className="live-dot" aria-hidden="true"></span>Deck editor
              </span>
              <span className="demo-caption-note">
                {deck.slides.length} slides · {THEMES[deck.theme].name} theme
              </span>
            </div>
            <EditorDemo controller={controller} onPresent={() => setPresentOpen(true)} onExport={() => setExportOpen(true)} />
            <noscript>
              <p className="noscript">The editor needs JavaScript. You can still read about Lectern on the main page.</p>
            </noscript>
          </div>
        </div>
      </main>

      <OutlineDialog request={outlineRequest} onClose={() => setOutlineRequest(null)} onComplete={completeOutline} />
      <ExportDialog open={exportOpen} deck={deck} onClose={() => setExportOpen(false)} />
      <PresentDialog open={presentOpen} deck={deck} onClose={exitPresent} />

      <div className={`toast${controller.toast ? " is-visible" : ""}`} id="toast" role="status" aria-live="polite">
        {controller.toast?.message ?? ""}
      </div>
      <div id="print-root" className="print-root" aria-hidden="true">
        {deck.slides.map((slide, index) => (
          <div className="print-page" key={index}>
            <SlideView slide={slide} index={index} deck={deck} />
          </div>
        ))}
      </div>
    </>
  );
}
