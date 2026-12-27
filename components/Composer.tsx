"use client";

import { useRef, useState } from "react";
import { PROMPTS, detectPreset, type PresetKey } from "@/lib/deck";

const HELP_DEFAULT = "One topic is enough. We’ll suggest the audience, tone and slide count.";

interface ComposerProps {
  onStart: (prompt: string, preset: PresetKey | null) => void;
}

/** Topic box and example chips. The welcome page and the dashboard share it. */
export function Composer({ onStart }: ComposerProps) {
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
    <>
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
    </>
  );
}
