"use client";

import { EditorDemo } from "@/components/EditorDemo";
import type { DeckController } from "@/components/useDeck";

interface HeroProps {
  controller: DeckController;
  onPresent: () => void;
  onExport: () => void;
}

export function Hero({ controller, onPresent, onExport }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">AI presentation maker</p>
          <h1 id="hero-title">A deck that <em>survives</em> PowerPoint</h1>
          <p className="hero-lede">Start with a sentence. Shape the outline. Get an editable presentation that still looks like your preview when you open the file.</p>

          <div className="hero-actions">
            <a className="btn btn-ink btn-hero" href="/dashboard">
              Make a deck in the dashboard
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </a>
            <p>Type a topic on the dashboard. Shape the outline, then generate the slides.</p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="demo-caption">
            <span className="demo-flag">
              <span className="live-dot" aria-hidden="true"></span>Interactive preview
            </span>
            <span className="demo-caption-note">
              Click around · edits stay in this browser
            </span>
          </div>

          <EditorDemo controller={controller} onPresent={onPresent} onExport={onExport} />
          <noscript>
            <p className="noscript">The interactive editor needs JavaScript. You can still read about Lectern below.</p>
          </noscript>
        </div>
      </div>
    </section>
  );
}
