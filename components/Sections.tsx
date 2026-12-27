"use client";

import { memo } from "react";
import { Brand } from "@/components/Brand";

export function Creed() {
  return (
    <section className="creed" aria-label="Four promises">
      <div className="container creed-inner">
        <span>Outline first</span><span className="creed-dot" aria-hidden="true"></span>
        <span>Editable in PowerPoint</span><span className="creed-dot" aria-hidden="true"></span>
        <span>No invented sources</span><span className="creed-dot" aria-hidden="true"></span>
        <span>Light on phones</span>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Why Lectern</p>
          <h2 className="display" id="why-title">Most AI decks look finished. <em>Until you open the file</em></h2>
          <p className="section-intro">Lectern is built for the file, not just the browser preview. Every layout is designed for PowerPoint first, then drawn the same way on the web and in PDF.</p>
        </header>

        <div className="promise-grid">
          <article className="promise">
            <span className="promise-num">01</span>
            <h3>Outline first</h3>
            <p>Approve the structure before a single slide is written. You shape the argument. Lectern handles the layout.</p>
            <span className="promise-tag">Less rework</span>
          </article>
          <article className="promise">
            <span className="promise-num">02</span>
            <h3>Still editable</h3>
            <p>Text, shapes, tables and charts stay native in PowerPoint. Change a line without rebuilding the slide.</p>
            <span className="promise-tag">Not pictures of slides</span>
          </article>
          <article className="promise">
            <span className="promise-num">03</span>
            <h3>No invented sources</h3>
            <p>A citation appears only when you supplied it or a retrieval step fetched it. Anything else is flagged “needs source”.</p>
            <span className="promise-tag">Honest by default</span>
          </article>
          <article className="promise">
            <span className="promise-num">04</span>
            <h3>Light on data</h3>
            <p>Made for a mid-range Android phone on a slow connection. Your work is still there when you get back.</p>
            <span className="promise-tag">No heavy downloads</span>
          </article>
        </div>
      </div>
    </section>
  );
}

export function How({ onFocusPrompt }: { onFocusPrompt: () => void }) {
  return (
    <section className="section how" id="how" aria-labelledby="how-title">
      <div className="container how-grid">
        <div className="how-intro">
          <p className="eyebrow">How it works</p>
          <h2 className="display" id="how-title">Three steps. <em>No blank canvas</em></h2>
          <p className="how-lede">Bring a topic in your own words. Lectern proposes the shape of the deck. You stay in charge of what goes on each slide.</p>
          <a
            className="text-link"
            href="#make"
            data-focus-prompt
            onClick={event => {
              event.preventDefault();
              onFocusPrompt();
            }}
          >
            Try it with a topic <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4" /></svg>
          </a>
        </div>

        <ol className="steps">
          <li className="step">
            <div className="step-copy">
              <span className="step-num">01</span>
              <h3>Bring the idea</h3>
              <p>Type a topic. Audience, tone and slide count are suggested and easy to change. One sentence is enough to start.</p>
            </div>
            <div className="step-visual" aria-hidden="true">
              <div className="mini-prompt">
                <p className="mini-prompt-text">Climate change for Grade 10 — what it is, why it matters, and what we can do.</p>
                <div className="mini-chips"><span>Grade 10</span><span>Teach</span><span>10 slides</span><span>Warm</span></div>
              </div>
            </div>
          </li>
          <li className="step">
            <div className="step-copy">
              <span className="step-num">02</span>
              <h3>Shape the argument</h3>
              <p>The outline arrives first. Rename a slide, move a point, cut a section. Nothing is written until you approve it.</p>
            </div>
            <div className="step-visual" aria-hidden="true">
              <div className="mini-sheet">
                <div className="mini-sheet-head"><span>Outline</span><span>5 slides</span></div>
                <div className="mini-row"><span>01</span><span>Our changing climate</span></div>
                <div className="mini-row"><span>02</span><span>What we will cover</span></div>
                <div className="mini-row"><span>03</span><span>Why the planet is warming</span></div>
                <div className="mini-row"><span>04</span><span>Evidence we can measure</span></div>
              </div>
            </div>
          </li>
          <li className="step">
            <div className="step-copy">
              <span className="step-num">03</span>
              <h3>Make it yours, then take it</h3>
              <p>Switch themes, change a layout, ask for a rewrite. Export an editable PowerPoint or a PDF that matches what you see.</p>
            </div>
            <div className="step-visual" aria-hidden="true">
              <div className="mini-export">
                <div className="file-chip">
                  <span className="file-ext">PPTX</span>
                  <span className="file-info"><strong>Editable slides</strong><small>Native text · notes</small></span>
                  <svg className="file-check" viewBox="0 0 16 16"><path d="m3 8.5 3.2 3.2L13 4.8" /></svg>
                </div>
                <div className="file-chip">
                  <span className="file-ext file-ext-pdf">PDF</span>
                  <span className="file-info"><strong>Print-ready</strong><small>Same layout · vector text</small></span>
                  <svg className="file-check" viewBox="0 0 16 16"><path d="m3 8.5 3.2 3.2L13 4.8" /></svg>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function Audience() {
  return (
    <section className="audience" aria-label="Who Lectern is for">
      <div className="container audience-inner">
        <p className="audience-lead">For lessons, pitches, and <em>Sunday mornings</em></p>
        <ul className="audience-list">
          <li><span>01</span>Students and teachers</li>
          <li><span>02</span>Small teams and freelancers</li>
          <li><span>03</span>Church and community speakers</li>
        </ul>
      </div>
    </section>
  );
}

export function Closing({ onFocusPrompt }: { onFocusPrompt: () => void }) {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="container closing-inner">
        <p className="eyebrow eyebrow-light">Your turn</p>
        <h2 id="closing-title">Your next deck starts with <em>one sentence</em></h2>
        <div className="closing-action">
          <a
            className="btn btn-paper"
            href="#make"
            data-focus-prompt
            onClick={event => {
              event.preventDefault();
              onFocusPrompt();
            }}
          >
            Start in the live demo <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </a>
          <p>No account needed · just a topic</p>
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    question: "Is Lectern live yet?",
    answer: "Not yet. Lectern is at the plan stage, and this page is a working preview. You can edit the sample deck, download a real editable PowerPoint file and print it to PDF. Accounts, billing and cloud saving are not built here.",
  },
  {
    question: "Will my PowerPoint file stay editable?",
    answer: "That is the design goal. Text, shapes, tables and charts map to native PowerPoint objects, and speaker notes carry across. Every layout is built for PPTX first, so the file keeps the same geometry as your preview.",
  },
  {
    question: "What stops Lectern from inventing sources?",
    answer: "A citation appears only if you supplied the source or a retrieval step fetched it. Otherwise the claim is marked “needs source”. Lectern does not make up references to look complete.",
  },
  {
    question: "How is this different from other AI deck tools?",
    answer: "Four choices set it apart: you approve the outline before slides are written, the export is designed for PowerPoint first, sources stay honest, and the editor is built to work on a mid-range phone and a slow connection.",
  },
  {
    question: "Does it work on a phone?",
    answer: "Yes. The plan switches the editor to a vertical slide list on small screens, with touch-friendly controls. The preview on this page also works on a phone.",
  },
  {
    question: "Is my content used to train models?",
    answer: "No. You own your content, apart from third-party image licences, and Lectern does not train models on it. Data export and deletion are planned as self-serve actions.",
  },
];

export const Faq = memo(function Faq() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-intro">
          <p className="eyebrow">FAQ</p>
          <h2 className="display" id="faq-title">Good questions. <em>Plain answers</em></h2>
          <p>The demo above is the fastest way to see how Lectern works. These are the details people ask about first.</p>
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>{item.question}</summary>
              <div className="faq-answer"><p>{item.answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
});

export const Footer = memo(function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Brand />
            <p className="footer-tagline">The deck that survives PowerPoint</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#why">Why Lectern</a>
            <a href="#how">How it works</a>
            <a href="#templates">Themes</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Lectern. Working name; preview site. Features and prices are planned and may change.</p>
        </div>
      </div>
    </footer>
  );
});
