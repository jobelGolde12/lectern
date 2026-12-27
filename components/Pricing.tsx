"use client";

import { useState } from "react";

interface PricingProps {
  onFocusPrompt: () => void;
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 4.8" /></svg>
  );
}

export function Pricing({ onFocusPrompt }: PricingProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const yearly = billing === "yearly";

  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="pricing-head">
          <div>
            <p className="eyebrow">Planned pricing</p>
            <h2 className="display" id="pricing-title">Start free. <em>Go further when you need to</em></h2>
          </div>
          <div className="billing-toggle" role="group" aria-label="Billing period">
            <button type="button" data-billing="monthly" aria-pressed={!yearly} onClick={() => setBilling("monthly")}>
              Monthly
            </button>
            <button type="button" data-billing="yearly" aria-pressed={yearly} onClick={() => setBilling("yearly")}>
              Yearly <span>save $21</span>
            </button>
          </div>
        </div>

        <div className="price-grid">
          <article className="price-card price-card-free">
            <div className="price-card-head">
              <div><h3>Free</h3><p>For trying ideas and everyday lessons.</p></div>
            </div>
            <p className="price">
              <span className="price-currency">$</span><span className="price-amount">0</span><span className="price-period">/ month</span>
            </p>
            <p className="price-note">Free to start · no card needed</p>
            <a
              className="btn btn-outline price-cta"
              href="#make"
              data-focus-prompt
              onClick={event => {
                event.preventDefault();
                onFocusPrompt();
              }}
            >
              Try the demo <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </a>
            <ul className="feature-list">
              <li><Check /><span><strong>5 AI decks</strong> a month</span></li>
              <li><Check /><span><strong>15 slides</strong> per deck</span></li>
              <li><Check /><span><strong>30 AI edits</strong> a month</span></li>
              <li><Check /><span>All six themes and core layouts</span></li>
              <li><Check /><span>PowerPoint and PDF export, 30 a day</span></li>
              <li><Check /><span>Read-only share links</span></li>
              <li className="feature-muted"><Check /><span>A small “Made with Lectern” line on the final slide</span></li>
            </ul>
          </article>

          <article className="price-card price-card-pro">
            <div className="price-card-head">
              <div><h3>Pro</h3><p>For people who present every week.</p></div>
            </div>
            <p className="price">
              <span className="price-currency">$</span>
              <span className="price-amount" id="pro-amount">{yearly ? "39" : "5"}</span>
              <span className="price-period" id="pro-period">{yearly ? "/ year" : "/ month"}</span>
            </p>
            <p className="price-note" id="pro-note">
              {yearly ? "About $3.25 a month, billed yearly · save $21" : "Billed monthly · cancel in two clicks"}
            </p>
            <a
              className="btn btn-light price-cta"
              href="#make"
              data-focus-prompt
              onClick={event => {
                event.preventDefault();
                onFocusPrompt();
              }}
            >
              Try the demo <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </a>
            <ul className="feature-list">
              <li><Check /><span><strong>100 AI decks</strong> a month</span></li>
              <li><Check /><span><strong>40 slides</strong> per deck</span></li>
              <li><Check /><span><strong>1,000 AI edits</strong> a month</span></li>
              <li><Check /><span>All layouts, including premium</span></li>
              <li><Check /><span>No ads, no Lectern branding, custom brand</span></li>
              <li><Check /><span>Share links with an expiry date</span></li>
              <li><Check /><span>100 versions of history and priority generation</span></li>
            </ul>
          </article>
        </div>
        <p className="planned-note">
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" /><path d="M8 7.2v4M8 4.7v.2" /></svg>
          <span>Prices and limits are proposals from the product plan. A local price of about ₱199 a month is planned for the Philippines.</span>
        </p>
      </div>
    </section>
  );
}
