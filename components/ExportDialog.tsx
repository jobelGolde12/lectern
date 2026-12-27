"use client";

import { useEffect, useRef, useState } from "react";
import type PptxGenJS from "pptxgenjs";
import { THEMES, fileSafeTitle, slideLayout, type Deck, type Slide, type ThemeId } from "@/lib/deck";

type PptxDeck = PptxGenJS;
type PptxSlide = ReturnType<PptxDeck["addSlide"]>;
type PptxTheme = (typeof THEMES)[ThemeId]["pptx"];
type TextOptions = NonNullable<Parameters<PptxSlide["addText"]>[1]>;

function addRule(pptx: PptxDeck, slide: PptxSlide, x: number, y: number, w: number, color: string) {
  slide.addShape(pptx.ShapeType.line, { x, y, w, h: 0, line: { color, width: 0.75 } });
}

function addSlotText(slide: PptxSlide, text: string, x: number, y: number, w: number, options: Partial<TextOptions>) {
  const base: TextOptions = { x, y, w, h: 0.72, fontFace: "Calibri", fontSize: 20, margin: 0, valign: "top", fit: "shrink", color: "20201D", breakLine: false, isTextBox: true };
  slide.addText(text, Object.assign(base, options));
}

function addBrandMark(pptx: PptxDeck, slide: PptxSlide, x: number, y: number, color: string, accent: string) {
  slide.addShape(pptx.ShapeType.ellipse, { x, y: y + 0.06, w: 0.08, h: 0.08, fill: { color: accent }, line: { color: accent, width: 0 } });
  slide.addText("Made with Lectern", { x: x + 0.16, y, w: 2.2, h: 0.22, fontFace: "Calibri", fontSize: 9, color, margin: 0, valign: "middle", charSpacing: 0.4 });
}

function addImageSlide(pptx: PptxDeck, pptxSlide: PptxSlide, slide: Slide, theme: PptxTheme, isImageLeft: boolean, isLast: boolean, imageData: string) {
  const imageW = 6.27;
  const imageX = isImageLeft ? 0 : 13.333 - imageW;
  const textX = isImageLeft ? 7.62 : 0.72;
  const textW = isImageLeft ? 5.1 : 5.95;
  pptxSlide.addImage({ data: imageData, x: imageX, y: 0, w: imageW, h: 7.5 });
  pptxSlide.addText("Demo image · generated for Lectern", { x: imageX + 0.28, y: 7.5 - 0.55, w: 2.35, h: 0.27, fontFace: theme.body, fontSize: 8, color: "FFFFFF", fill: { color: "1A1A18", transparency: 38 }, margin: 3, valign: "middle" });
  pptxSlide.addText((slide.kicker || "").toUpperCase(), { x: textX, y: 1.28, w: textW, h: 0.26, fontFace: theme.body, fontSize: 10, bold: true, color: theme.accent, charSpacing: 1.6, margin: 0, valign: "middle", fit: "shrink" });
  const size = slide.title.length > 64 ? 29 : slide.title.length > 42 ? 33 : 38;
  pptxSlide.addText(slide.title, { x: textX, y: 1.68, w: textW, h: 1.9, fontFace: theme.head, fontSize: size, bold: Boolean(theme.headBold), color: theme.text, margin: 0, valign: "top", fit: "shrink", breakLine: false, isTextBox: true });
  const startY = 3.78;
  const slot = 0.82;
  slide.bullets.forEach((bullet, index) => {
    const y = startY + index * slot;
    addRule(pptx, pptxSlide, textX, y, textW, theme.rule);
    addSlotText(pptxSlide, bullet, textX, y + 0.13, textW, { fontFace: theme.body, fontSize: 20, color: theme.text });
  });
  if (isLast) {
    const lastY = startY + Math.max(0, slide.bullets.length - 1) * slot + slot + 0.02;
    addBrandMark(pptx, pptxSlide, textX, Math.min(lastY, 6.98), theme.muted, theme.accent);
  }
}

function addWideSlide(pptx: PptxDeck, pptxSlide: PptxSlide, slide: Slide, theme: PptxTheme, twoColumn: boolean, isLast: boolean) {
  const x = twoColumn ? 0.72 : 1.48;
  const w = twoColumn ? 11.9 : 10.35;
  pptxSlide.addText((slide.kicker || "").toUpperCase(), { x, y: twoColumn ? 0.48 : 1.08, w, h: 0.26, fontFace: theme.body, fontSize: 10, bold: true, color: theme.accent, charSpacing: 1.6, margin: 0, valign: "middle", fit: "shrink" });
  const size = slide.title.length > 64 ? 26 : slide.title.length > 42 ? 30 : 34;
  pptxSlide.addText(slide.title, { x, y: twoColumn ? 0.85 : 1.45, w, h: 1.0, fontFace: theme.head, fontSize: size, bold: Boolean(theme.headBold), color: theme.text, margin: 0, valign: "top", fit: "shrink", breakLine: false, isTextBox: true });
  const bulletSize = twoColumn ? 20 : 22;
  if (twoColumn) {
    const mid = Math.ceil(slide.bullets.length / 2);
    const cols = [
      { items: slide.bullets.slice(0, mid), x: 0.72, w: 5.55 },
      { items: slide.bullets.slice(mid), x: 6.92, w: 5.6 },
    ];
    let lowest = 2.25;
    cols.forEach(col => {
      col.items.forEach((bullet, index) => {
        const y = 2.25 + index * 0.82;
        lowest = Math.max(lowest, y + 0.78);
        addRule(pptx, pptxSlide, col.x, y, col.w, theme.rule);
        addSlotText(pptxSlide, bullet, col.x, y + 0.13, col.w, { fontFace: theme.body, fontSize: bulletSize, color: theme.text });
      });
    });
    if (isLast) addBrandMark(pptx, pptxSlide, 0.72, Math.min(lowest + 0.08, 6.96), theme.muted, theme.accent);
  } else {
    const startY = 2.95;
    const slot = 0.82;
    slide.bullets.forEach((bullet, index) => {
      const y = startY + index * slot;
      addRule(pptx, pptxSlide, x, y, w, theme.rule);
      addSlotText(pptxSlide, bullet, x, y + 0.13, w, { fontFace: theme.body, fontSize: bulletSize, color: theme.text });
    });
    if (isLast) addBrandMark(pptx, pptxSlide, x, Math.min(startY + Math.max(0, slide.bullets.length - 1) * slot + slot + 0.02, 6.98), theme.muted, theme.accent);
  }
}

async function imageToDataUrl(src: string): Promise<string> {
  const response = await fetch(src);
  if (!response.ok) throw new Error("Image could not be loaded");
  const blob = await response.blob();
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Image could not be read"));
    reader.readAsDataURL(blob);
  });
}

interface ExportDialogProps {
  open: boolean;
  deck: Deck;
  onClose: () => void;
}

export function ExportDialog({ open, deck, onClose }: ExportDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const downloadRef = useRef<HTMLButtonElement | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setStatus("");
      setError(false);
      dialog.showModal();
      document.documentElement.classList.add("modal-open");
      downloadRef.current?.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function setExportStatus(message: string, isError = false) {
    setStatus(message);
    setError(isError);
  }

  async function downloadPptx() {
    setBusy(true);
    setExportStatus("Building your editable PowerPoint…");
    try {
      await new Promise(resolve => setTimeout(resolve, 60));
      const { default: PptxGenJSClass } = await import("pptxgenjs");
      const pptx = new PptxGenJSClass();
      const theme = (THEMES[deck.theme] || THEMES.ledger).pptx;
      pptx.layout = "LAYOUT_WIDE";
      pptx.author = "Lectern demo";
      pptx.company = "Lectern";
      pptx.title = deck.title;
      pptx.subject = "Interactive demo deck from lectern";
      pptx.theme = { headFontFace: theme.head, bodyFontFace: theme.body };

      const imageCache = new Map<string, string>();
      for (let index = 0; index < deck.slides.length; index += 1) {
        const slide = deck.slides[index];
        const layout = slideLayout(slide);
        const pptxSlide = pptx.addSlide();
        pptxSlide.background = { color: theme.bg };
        const isLast = index === deck.slides.length - 1;
        if (/^image-/.test(layout) && slide.imageData) {
          const src = slide.imageData.src;
          if (!imageCache.has(src)) imageCache.set(src, await imageToDataUrl(src));
          addImageSlide(pptx, pptxSlide, slide, theme, layout === "image-left", isLast, imageCache.get(src) as string);
        } else {
          addWideSlide(pptx, pptxSlide, slide, theme, layout === "two-column", isLast);
        }
        if (slide.notes) pptxSlide.addNotes(slide.notes);
      }
      const fileName = `${fileSafeTitle(deck.title)}-lectern-demo.pptx`;
      await pptx.writeFile({ fileName });
      setExportStatus(`Downloaded ${fileName}. Open it in PowerPoint and try editing any line`);
    } catch (caught) {
      console.error(caught);
      setExportStatus("The file could not be built. Your deck is safe. Try again.", true);
    } finally {
      setBusy(false);
    }
  }

  function printToPdf() {
    setExportStatus("Print window opened. Choose “Save as PDF” and turn on background graphics");
    window.print();
  }

  return (
    <dialog
      className="modal"
      id="export-dialog"
      aria-labelledby="export-title"
      ref={dialogRef}
      onClose={() => {
        document.documentElement.classList.remove("modal-open");
        onClose();
      }}
      onClick={event => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <div className="modal-card modal-card-export">
        <div className="modal-top">
          <p className="eyebrow">Your demo deck</p>
          <button className="modal-close" type="button" aria-label="Close export options" onClick={() => dialogRef.current?.close()}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 3.5 9 9M12.5 3.5l-9 9" /></svg>
          </button>
        </div>
        <h2 className="modal-title" id="export-title">Take it with you.</h2>
        <p className="modal-lede">Both files are made in this browser from your current slides, theme and speaker notes.</p>
        <div className="export-grid">
          <article className="export-card">
            <span className="export-tag">PPTX</span>
            <h3>Editable PowerPoint</h3>
            <p>Native text boxes, shapes, notes and pictures. Opens in PowerPoint, Keynote, Impress and Google Slides.</p>
            <button className="btn btn-ink" id="download-pptx" type="button" ref={downloadRef} disabled={busy} onClick={downloadPptx}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13h10" /></svg>
              Download .pptx
            </button>
          </article>
          <article className="export-card">
            <span className="export-tag export-tag-pdf">PDF</span>
            <h3>Print-ready PDF</h3>
            <p>Opens your browser’s print window. Choose “Save as PDF”, paper size 13.333 × 7.5 in, and turn on background graphics.</p>
            <button className="btn btn-outline" id="download-pdf" type="button" onClick={printToPdf}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5.5V2.5h10v3M3 10.5H2v3h12v-3h-1M8 2.5v7M5.5 7 8 9.5 10.5 7" /></svg>
              Print / save PDF
            </button>
          </article>
        </div>
        <p className={`export-status${error ? " is-error" : ""}`} id="export-status" role="status" aria-live="polite">{status}</p>
        <p className="export-note">The free plan adds one small “Made with Lectern” line to the final slide. It is in both files.</p>
      </div>
    </dialog>
  );
}
