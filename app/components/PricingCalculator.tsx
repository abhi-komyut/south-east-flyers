"use client";

import { useState } from "react";

const QUANTITIES = [1000, 2500, 5000, 10000, 20000];
const GOOD_FOR = [
  "A test run, or the streets around one listing or shop",
  "A tight radius around your business",
  "Half of a typical suburb",
  "A whole suburb the size of Brighton",
  "Two or three neighbouring suburbs",
];

export default function PricingCalculator() {
  const [index, setIndex] = useState(2);

  return (
    <div className="bg-white text-ink rounded-card p-[clamp(26px,4vw,56px)] grid items-end gap-x-[72px] gap-y-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] shadow-[0_30px_60px_-32px_rgba(2,30,30,0.7)]">
      <div className="flex flex-col gap-5">
      <p id="calc-label" className="m-0 font-display text-[clamp(26px,2.8vw,40px)] leading-[1.1]">
        How many flyers?
      </p>
      <div role="group" aria-labelledby="calc-label" className="flex flex-wrap gap-2.5 lg:flex-nowrap">
        {QUANTITIES.map((n, i) => (
          <button
            key={n}
            type="button"
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
            className={`press min-h-[60px] flex-1 px-4 rounded-btn font-semibold text-[18px] [font-variant-numeric:tabular-nums] border transition-colors ${
              i === index ? "bg-navy text-white border-navy" : "bg-white text-ink border-field-border hover:border-navy"
            }`}
          >
            {n.toLocaleString("en-AU")}
          </button>
        ))}
      </div>
      </div>
      <div className="flex flex-col gap-2 border-t border-line pt-7 lg:min-h-[150px] lg:border-l lg:border-t-0 lg:pl-[clamp(32px,4vw,60px)] lg:pt-0">
        <p className="m-0 text-sm text-muted">That&rsquo;s roughly</p>
        <p aria-live="polite" className="m-0 font-display text-[clamp(28px,3.4vw,46px)] leading-[1.06] text-navy">
          {GOOD_FOR[index]}
        </p>
      </div>
      <p className="m-0 text-[15px] leading-snug text-muted lg:col-span-2">Exclusive delivery, GPS-tracked. Tell us your quantity for a free, no-obligation quote.</p>
    </div>
  );
}
