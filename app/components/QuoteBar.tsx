"use client";

import { useState } from "react";

/** Fired by QuoteBar, picked up by QuickQuoteForm on the same page. */
export const QUOTE_PREFILL_EVENT = "sef:quote-prefill";
export type QuotePrefill = { suburb: string; flyers: string };

/** Two-field starter under the homepage hero. Carries both answers into the quote form. */
export default function QuoteBar() {
  const [suburb, setSuburb] = useState("");
  const [flyers, setFlyers] = useState("5000");
  const field = "h-[58px] w-full rounded-input border border-field-border bg-white px-4 text-[17px] text-ink focus:outline-none focus:border-navy";

  return (
    <div className="relative z-[2] -mt-[76px] px-[clamp(20px,4vw,48px)]">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent<QuotePrefill>(QUOTE_PREFILL_EVENT, { detail: { suburb, flyers } }));
          document.getElementById("quote")?.scrollIntoView();
          document.getElementById("quote-name")?.focus({ preventScroll: true });
        }}
        className="hero-rise mx-auto flex max-w-[1248px] flex-wrap items-end gap-x-5 gap-y-[18px] rounded-card bg-white p-[clamp(20px,2.2vw,32px)] shadow-[0_24px_60px_-24px_rgba(4,60,60,0.45)]"
      >
        <div className="flex flex-[1.3_1_240px] flex-col gap-1.5">
          <label htmlFor="bar-suburb" className="text-[15px] font-semibold">Where should we deliver?</label>
          <input id="bar-suburb" value={suburb} onChange={(e) => setSuburb(e.target.value)} placeholder="Brighton, Hampton, Sandringham" className={field} />
        </div>
        <div className="flex flex-[1_1_200px] flex-col gap-1.5">
          <label htmlFor="bar-flyers" className="text-[15px] font-semibold">How many flyers?</label>
          <select id="bar-flyers" value={flyers} onChange={(e) => setFlyers(e.target.value)} className={field}>
            {[1000, 2500, 5000, 10000, 20000].map((n) => (
              <option key={n} value={n}>{n.toLocaleString("en-AU")}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="press h-[58px] flex-[0.7_1_220px] rounded-btn bg-cta text-[18px] font-bold text-ink transition-colors hover:bg-cta-hover">
          Get a free quote
        </button>
      </form>
    </div>
  );
}
