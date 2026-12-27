"use client";

import { useRef, useState } from "react";
import { PROMPTS, detectPreset, type PresetKey } from "@/lib/deck";
import { EditorDemo } from "@/components/EditorDemo";
import { apiEnabled } from "@/lib/api";
import type { DeckController } from "@/components/useDeck";

const HELP_DEFAULT = "One topic is enough. We’ll suggest the audience, tone and slide count.";

interface HeroProps {
  controller: DeckController;
  onStart: (prompt: string, preset: PresetKey | null) => void;
  onPresent: () => void;
  onExport: () => void;
}

export function Hero({ controller, onStart, onPresent, onExport }: HeroProps) {
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  function submit() {
    const text = prompt.trim();
    if (!text) {
      setError("Add a topic first — one sentence is enough");
      inputRef.current?.focus();
      return;
    }
    setError("");
    onStart(text, detectPreset(text));
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">AI presentation maker</p>
          <h1 id="hero-title">A deck that <em>survives</em> PowerPoint</h1>
          <p className="hero-lede">Start with a sentence. Shape the outline. Get an editable presentation that still looks like your preview when you open the file.</p>

          <form
            className="composer"
            id="prompt-form"
            noValidate
            onSubmit={event => {
              event.preventDefault();
              submit();
            }}
          >
            <label className="sr-only" htmlFor="prompt-input">What is your presentation about?</label>
            <div className="composer-field">
              <textarea
                id="prompt-input"
                ref={inputRef}
                name="topic"
                rows={2}
                maxLength={200}
                placeholder="What is your presentation about?"
                aria-describedby="prompt-help"
                aria-invalid={error ? "true" : "false"}
                value={prompt}
                onChange={event => {
                  setPrompt(event.target.value);
                  if (error) setError("");
                }}
                onKeyDown={event => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    submit();
                  }
                }}
              />
              <button className="btn btn-ink" type="submit">
                Build my outline
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </button>
            </div>
            <p className={`composer-help${error ? " is-error" : ""}`} id="prompt-help">
              {error || HELP_DEFAULT}
            </p>
          </form>

          <div className="prompt-chips" role="group" aria-label="Example topics">
            <span className="prompt-chips-label">Try a topic</span>
            {(Object.keys(PROMPTS) as PresetKey[]).map(key => (
              <button
                key={key}
                className="chip"
                type="button"
                data-preset={key}
                onClick={() => {
                  setPrompt(PROMPTS[key]);
                  setError("");
                  onStart(PROMPTS[key], key);
                }}
              >
                {PROMPTS[key]}
              </button>
            ))}
          </div>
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
