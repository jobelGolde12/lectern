"use client";

import { THEMES, type ThemeId } from "@/lib/deck";

interface ThemesProps {
  theme: ThemeId;
  onSelect: (theme: ThemeId) => void;
}

const CARDS: { id: ThemeId; art: React.ReactNode }[] = [
  {
    id: "ledger",
    art: (
      <span className="theme-art theme-ledger art-ledger">
        <span className="art-kicker">Q3 review</span>
        <span className="art-title">The quarter in three numbers</span>
        <span className="art-stats">
          <span className="art-stat"><strong>18%</strong><span>Revenue</span></span>
          <span className="art-stat"><strong>2.4k</strong><span>New users</span></span>
          <span className="art-stat"><strong>94%</strong><span>Retention</span></span>
        </span>
      </span>
    ),
  },
  {
    id: "chalk",
    art: (
      <span className="theme-art theme-chalk art-chalk">
        <span className="art-kicker">Science · Lesson 04</span>
        <span className="art-title">The water cycle</span>
        <span className="art-pills"><span>Evaporation</span><span>Condensation</span><span>Precipitation</span></span>
      </span>
    ),
  },
  {
    id: "field",
    art: (
      <span className="theme-art theme-field art-field">
        <span className="art-sun" aria-hidden="true"></span>
        <span className="art-kicker">Field notes · 01</span>
        <span className="art-title">Rooted<br />here</span>
        <span className="art-sub">A field guide to local food</span>
      </span>
    ),
  },
  {
    id: "signal",
    art: (
      <span className="theme-art theme-signal art-signal">
        <span className="art-signal-block" aria-hidden="true"></span>
        <span className="art-kicker">Seed round · 2027</span>
        <span className="art-title">The next grid is here</span>
        <span className="art-sub">Clean power, built by communities</span>
      </span>
    ),
  },
  {
    id: "quarto",
    art: (
      <span className="theme-art theme-quarto art-quarto">
        <span className="art-kicker">Literature review</span>
        <span className="art-title">Sources, checked</span>
        <span className="art-quarto-cols">
          <span><b>01</b> A citation appears only when a real source exists</span>
          <span><b>02</b> Missing claims are marked for review</span>
        </span>
      </span>
    ),
  },
  {
    id: "night",
    art: (
      <span className="theme-art theme-night art-night">
        <span className="art-kicker">Year in review</span>
        <span className="art-night-row">
          <span className="art-title">What we<br /><em>learned</em></span>
          <span className="art-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
        </span>
      </span>
    ),
  },
];

const DESCRIPTIONS: Record<ThemeId, string> = {
  ledger: "Business · serif headings",
  chalk: "Teaching · high contrast",
  field: "Warm · earth tones",
  signal: "Pitch · bold and direct",
  quarto: "Academic · calm and clear",
  night: "Dark · focused and quiet",
};

export function Themes({ theme, onSelect }: ThemesProps) {
  return (
    <section className="section templates" id="templates" aria-labelledby="templates-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Six themes</p>
          <h2 className="display" id="templates-title">A look that fits <em>the room</em></h2>
          <p className="section-intro">Pick a theme below and the live deck above changes with you. Every theme uses fonts that exist in Office, so exports keep their shape.</p>
        </header>

        <div className="themes-grid">
          {CARDS.map(card => {
            const isCurrent = card.id === theme;
            const name = THEMES[card.id].name;
            return (
              <button
                key={card.id}
                className={`theme-card${isCurrent ? " is-current" : ""}`}
                type="button"
                data-theme={card.id}
                aria-label={isCurrent ? `Current theme: ${name}` : `Use the ${name} theme in the demo`}
                onClick={() => onSelect(card.id)}
              >
                {card.art}
                <span className="theme-meta">
                  <span>
                    <strong className="theme-name">{name}</strong>
                    <span className="theme-desc">{DESCRIPTIONS[card.id]}</span>
                  </span>
                  <span className="theme-use" aria-hidden="true">
                    <span className="use-label">{isCurrent ? "In use" : "Use theme"}</span>{" "}
                    <svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
