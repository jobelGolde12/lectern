"use client";

import { useCallback, useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Audience, Closing, Creed, Faq, Footer, How, Why } from "@/components/Sections";
import { Themes } from "@/components/Themes";
import { Pricing } from "@/components/Pricing";
import { OutlineDialog, type OutlineRequest } from "@/components/OutlineDialog";
import { ExportDialog } from "@/components/ExportDialog";
import { PresentDialog } from "@/components/PresentDialog";
import { useDeck } from "@/components/useDeck";
import { SlideView } from "@/components/SlideView";
import { THEMES, type Deck, type PresetKey, type ThemeId } from "@/lib/deck";

export function SiteShell() {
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

  const selectTheme = useCallback((themeId: ThemeId) => {
    const changed = controller.applyTheme(themeId, true);
    showToast(changed ? `${THEMES[themeId].name} theme applied to the deck` : `${THEMES[themeId].name} is already in use`);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      document.getElementById("make")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      document.getElementById("theme-btn")?.focus({ preventScroll: true });
    }, 30);
  }, [controller, showToast]);

  const completeOutline = useCallback((next: Deck) => {
    controller.loadDeck(next);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      document.getElementById("make")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      const thumb = document.querySelector<HTMLElement>(".thumb.is-active");
      thumb?.focus({ preventScroll: true });
      showToast("Your demo deck is ready to edit");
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
      <Header onFocusPrompt={focusPrompt} />

      <main id="main">
        <Hero
          controller={controller}
          onStart={startOutline}
          onPresent={() => setPresentOpen(true)}
          onExport={() => setExportOpen(true)}
        />
        <Creed />
        <Why />
        <How onFocusPrompt={focusPrompt} />
        <Audience />
        <Themes theme={deck.theme} onSelect={selectTheme} />
        <Pricing onFocusPrompt={focusPrompt} />
        <Closing onFocusPrompt={focusPrompt} />
        <Faq />
      </main>

      <Footer />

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
