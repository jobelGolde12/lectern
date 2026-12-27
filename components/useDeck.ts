"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ASK_DEFAULT,
  PROMPTS,
  THEMES,
  THEME_ORDER,
  createDeck,
  readAsk,
  rewriteBullets,
  timeLabel,
  type Deck,
  type DeckSnapshot,
  type LayoutId,
  type Slide,
  type ThemeId,
  type WritingAction,
} from "@/lib/deck";

const WRITE_MESSAGES: Record<WritingAction, string> = {
  shorten: "Shortened · undo is in the top bar",
  formal: "Made more formal · undo is in the top bar",
  simplify: "Simplified · undo is in the top bar",
};

export interface ToastState {
  message: string;
  id: number;
}

export function useDeck() {
  const [deck, setDeck] = useState<Deck>(() => createDeck(PROMPTS.climate, "climate"));
  const [undoStack, setUndoStack] = useState<DeckSnapshot[]>([]);
  const [saveLabel, setSaveLabel] = useState("14:02");
  const [askStatus, setAskStatus] = useState({ text: ASK_DEFAULT, warn: false });
  const [toast, setToast] = useState<ToastState | null>(null);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const notesBaseline = useRef<DeckSnapshot | null>(null);
  const notesDirty = useRef(false);

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const markSaved = useCallback(() => setSaveLabel(timeLabel()), []);

  const pushHistory = useCallback((custom?: DeckSnapshot) => {
    setUndoStack(stack => {
      const snapshot: DeckSnapshot = custom ?? { title: deck.title, theme: deck.theme, slides: deck.slides };
      const next = [...stack, JSON.parse(JSON.stringify(snapshot)) as DeckSnapshot];
      return next.length > 30 ? next.slice(next.length - 30) : next;
    });
  }, [deck.title, deck.theme, deck.slides]);

  const clearHistory = useCallback(() => setUndoStack([]), []);

  const currentSlide = deck.slides[deck.current];

  const goToSlide = useCallback((index: number) => {
    notesDirty.current = false;
    setDeck(prev => {
      const count = prev.slides.length;
      const current = ((index % count) + count) % count;
      return { ...prev, current };
    });
    setAskStatus({ text: ASK_DEFAULT, warn: false });
  }, []);

  const undo = useCallback(() => {
    if (!undoStack.length) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoStack(stack => stack.slice(0, -1));
    setDeck(prev => ({
      ...prev,
      title: previous.title,
      theme: previous.theme,
      slides: previous.slides,
      current: Math.min(prev.current, previous.slides.length - 1),
    }));
    setSaveLabel(timeLabel());
    setAskStatus({ text: "Undone", warn: false });
    showToast("Last change undone");
  }, [undoStack, showToast]);

  const applyTheme = useCallback((themeId: ThemeId, recordHistory: boolean) => {
    if (!THEMES[themeId] || deck.theme === themeId) return false;
    if (recordHistory) pushHistory();
    setDeck(prev => ({ ...prev, theme: themeId }));
    markSaved();
    return true;
  }, [deck.theme, markSaved, pushHistory]);

  const cycleTheme = useCallback(() => {
    const next = THEME_ORDER[(THEME_ORDER.indexOf(deck.theme) + 1) % THEME_ORDER.length];
    if (applyTheme(next, true)) showToast(`${THEMES[next].name} theme applied`);
  }, [applyTheme, deck.theme, showToast]);

  const setLayout = useCallback((layoutId: LayoutId) => {
    const slide = deck.slides[deck.current];
    if (!slide || slide.layout === layoutId) return;
    pushHistory();
    setDeck(prev => {
      const slides = prev.slides.map((item, index) => (index === prev.current ? { ...item, layout: layoutId } : item));
      return { ...prev, slides };
    });
    markSaved();
    setAskStatus({ text: ASK_DEFAULT, warn: false });
  }, [deck.current, deck.slides, markSaved, pushHistory]);

  const rewrite = useCallback((action: WritingAction): boolean => {
    const slide = deck.slides[deck.current];
    const next = rewriteBullets(slide, action);
    if (next.join("|") === slide.bullets.join("|")) {
      setAskStatus({
        text: action === "shorten" ? "This slide is already short" : "This slide is already in that style",
        warn: true,
      });
      return false;
    }
    pushHistory();
    setDeck(prev => {
      const slides = prev.slides.map((item, index): Slide => (index === prev.current ? { ...item, bullets: next } : item));
      return { ...prev, slides };
    });
    markSaved();
    setAskStatus({ text: WRITE_MESSAGES[action], warn: false });
    return true;
  }, [deck.current, deck.slides, markSaved, pushHistory]);

  const ask = useCallback((text: string): boolean => {
    const result = readAsk(text);
    if (!result.action) {
      setAskStatus({ text: result.message, warn: result.warn });
      return false;
    }
    return rewrite(result.action);
  }, [rewrite]);

  const resetAskStatus = useCallback(() => setAskStatus({ text: ASK_DEFAULT, warn: false }), []);

  const focusNotes = useCallback(() => {
    notesBaseline.current = { title: deck.title, theme: deck.theme, slides: deck.slides };
    notesDirty.current = false;
  }, [deck.title, deck.theme, deck.slides]);

  const changeNotes = useCallback((value: string) => {
    const baseline = notesBaseline.current ?? { title: deck.title, theme: deck.theme, slides: deck.slides };
    notesBaseline.current = baseline;
    if (!notesDirty.current) {
      pushHistory(baseline);
      notesDirty.current = true;
    }
    setDeck(prev => {
      const slides = prev.slides.map((item, index) => (index === prev.current ? { ...item, notes: value } : item));
      return { ...prev, slides };
    });
    markSaved();
  }, [deck.title, deck.theme, deck.slides, markSaved, pushHistory]);

  const blurNotes = useCallback(() => {
    notesBaseline.current = null;
    notesDirty.current = false;
  }, []);

  const loadDeck = useCallback((next: Deck) => {
    setDeck({ ...next, current: 0 });
    setUndoStack([]);
    notesDirty.current = false;
    setAskStatus({ text: ASK_DEFAULT, warn: false });
    setSaveLabel(timeLabel());
  }, []);

  const resetDemo = useCallback(() => {
    setDeck(createDeck(PROMPTS.climate, "climate"));
    setUndoStack([]);
    notesDirty.current = false;
    setAskStatus({ text: ASK_DEFAULT, warn: false });
    setSaveLabel("14:02");
    showToast("Demo reset to the climate lesson");
  }, [showToast]);

  return {
    deck,
    currentSlide,
    undoStack,
    saveLabel,
    askStatus,
    toast,
    showToast,
    goToSlide,
    undo,
    applyTheme,
    cycleTheme,
    setLayout,
    rewrite,
    ask,
    resetAskStatus,
    focusNotes,
    changeNotes,
    blurNotes,
    loadDeck,
    resetDemo,
  };
}

export type DeckController = ReturnType<typeof useDeck>;
