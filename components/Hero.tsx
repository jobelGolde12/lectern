"use client";

import { Composer } from "@/components/Composer";
import { EditorDemo } from "@/components/EditorDemo";
import { apiEnabled } from "@/lib/api";
import type { PresetKey } from "@/lib/deck";
import type { DeckController } from "@/components/useDeck";

interface HeroProps {
  controller: DeckController;
  onStart: (prompt: string, preset: PresetKey | null) => void;
  onPresent: () => void;
  onExport: () => void;
}

export function Hero({ controller, onStart, onPresent, onExport }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">AI presentation maker</p>
          <h1 id="hero-title">A deck that <em>survives</em> PowerPoint</h1>
          <p className="hero-lede">Start with a sentence. Shape the outline. Get an editable presentation that still looks like your preview when you open the file.</p>

          <Composer onStart={onStart} />
        </div>

        <div className="hero-visual">
          <div className="demo-caption">
            <span className="demo-flag">
              <span className="live-dot" aria-hidden="true"></span>Interactive preview
            </span>
            <span className="demo-caption-note">
              {apiEnabled ? "Click around · edits stay in this browser" : "Click around · everything stays in this browser"}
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
