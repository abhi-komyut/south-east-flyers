"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "../lib/gtag";
import Reveal from "./Reveal";
import { QUOTE_PREFILL_EVENT, type QuotePrefill } from "./QuoteBar";

const WHATSAPP_NUMBER = "61402824070";
const QUANTITIES = [1000, 2500, 5000, 10000, 20000];

export default function QuickQuoteForm({
  heading = "Get a quote with a quick turnaround.",
  lead = "Tell us where and how many. We'll send pricing, a coverage map and a timeline. No obligation.",
  suburbHint = "e.g. Brighton, Hampton, Sandringham",
}: {
  heading?: string;
  lead?: string;
  suburbHint?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sent" | "blocked">("idle");
  const [waUrl, setWaUrl] = useState("");
  const [flyers, setFlyers] = useState("");
  const [suburb, setSuburb] = useState("");

  // Answers given in the homepage QuoteBar land here.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { suburb, flyers } = (e as CustomEvent<QuotePrefill>).detail;
      setSuburb(suburb);
      setFlyers(flyers);
    };
    window.addEventListener(QUOTE_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(QUOTE_PREFILL_EVENT, onPrefill);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const contact = (form.elements.namedItem("contact") as HTMLInputElement).value;
    const company = (form.elements.namedItem("company") as HTMLInputElement).value;
    
    const lines = [
      "Hi South East Flyers, I'd like a free quote.",
      `Name: ${name}`,
      `Contact: ${contact}`,
      company && `Company: ${company}`,
      flyers && `Number of flyers: ${flyers}`,
      suburb && `Suburb: ${suburb}`,
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    setWaUrl(url);

    // Open WhatsApp synchronously inside the click handler so it isn't treated
    // as a blocked popup. If the browser blocks it anyway, window.open returns
    // null and we show a manual link rather than claim we opened it.
    const win = window.open(url, "_blank", "noopener,noreferrer");

    trackEvent("form_submit", { form_name: "quick_quote" });
    trackEvent("generate_lead", { form_name: "quick_quote" });
    trackEvent("whatsapp_followup", { form_name: "quick_quote" });

    // Record the lead to the sheet as a backup to the WhatsApp message; log
    // failures instead of swallowing them silently.
    fetch("/api/lead-sheet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, contact, company, flyers, suburb }),
    }).catch((err) => console.error("lead-sheet post failed", err));

    setStatus(win ? "sent" : "blocked");
  }

  return (
    <section id="quote" aria-labelledby="quote-title" className="bg-navy text-white section-pad px-[clamp(20px,4vw,48px)]">
      <div className="max-w-[1248px] mx-auto flex flex-wrap gap-14 gap-x-[88px] items-center">
        <Reveal className="flex-[1_1_400px] flex flex-col gap-6">
          <h2 id="quote-title" className="m-0 font-display text-[clamp(34px,4.3vw,60px)] leading-[1.08]">
            {heading}
          </h2>
          <p className="m-0 text-[17px] leading-[1.7] text-white/85 max-w-[460px]">{lead}</p>
          <ul className="list-none m-0 p-0 flex flex-col gap-3">
            {["We reply within 1 business day", "A GPS route map after every run", "From 1,000 flyers, $180 per 1,000"].map((item) => (
              <li key={item} className="flex gap-3 items-center text-base">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-cta-on-dark shrink-0" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <p className="m-0 mt-2 text-sm text-white/85">
            Prefer to talk?{" "}
            <a href="tel:0402824070" className="text-white font-heading font-semibold [font-variant-numeric:tabular-nums]">0402 824 070</a>{" "}
            or <a href="https://wa.me/61402824070" target="_blank" rel="noopener noreferrer" className="text-white font-heading font-semibold">WhatsApp us</a>
          </p>
        </Reveal>

        <Reveal delay={100} className="flex-[1_1_420px] bg-white text-ink rounded-card p-7 sm:p-11 shadow-[0_30px_60px_-32px_rgba(2,30,30,0.6)]">
          {status !== "idle" ? (
            <div className="text-center py-7 flex flex-col items-center gap-4">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-navy" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="m-0 font-heading font-semibold text-lg mb-1.5">Quote request received</h3>
                {status === "sent" ? (
                  <p className="m-0 text-sm text-muted">
                    We&rsquo;ve opened WhatsApp for you and we&rsquo;ll get back to you with a quick turnaround on a detailed quote.
                  </p>
                ) : (
                  <p className="m-0 text-sm text-muted">
                    Your browser blocked the WhatsApp window. Tap below to send your details, and we&rsquo;ll reply with a quick turnaround.
                  </p>
                )}
              </div>
              {status === "blocked" && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex items-center justify-center min-h-[50px] px-6 rounded-btn bg-cta text-ink no-underline font-heading font-bold text-base hover:bg-cta-hover transition-colors"
                >
                  Open WhatsApp
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-5">
              <div role="group" aria-label="Pick a quantity" className="flex flex-wrap gap-2">
                {QUANTITIES.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setFlyers(String(n))}
                    aria-pressed={flyers === String(n)}
                    className={`press min-h-11 rounded-btn border px-3.5 text-[15px] font-semibold transition-colors ${
                      flyers === String(n) ? "border-ink bg-ink text-white" : "border-field-border bg-white text-ink hover:border-ink"
                    }`}
                  >
                    {n.toLocaleString("en-AU")}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-5">
                <div className="flex-[1_1_200px] flex flex-col gap-2">
                  <label htmlFor="quote-name" className="font-heading text-sm font-semibold">
                    Name <span className="text-required">*</span>
                  </label>
                  <input
                    type="text"
                    id="quote-name"
                    name="name"
                    required
                    autoComplete="name"
                    className="min-h-[50px] border border-field-border rounded-input px-3.5 text-base text-ink bg-white focus:outline-none focus:border-navy"
                  />
                </div>
                <div className="flex-[1_1_200px] flex flex-col gap-2">
                  <label htmlFor="quote-contact" className="font-heading text-sm font-semibold">
                    Contact <span className="text-required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="quote-contact"
                    name="contact"
                    required
                    autoComplete="tel"
                    placeholder="Phone number"
                    className="min-h-[50px] border border-field-border rounded-input px-3.5 text-base text-ink bg-white focus:outline-none focus:border-navy"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-5">
                <div className="flex-[1_1_200px] flex flex-col gap-2">
                  <label htmlFor="quote-company" className="font-heading text-sm font-semibold">
                    Company name
                  </label>
                  <input
                    type="text"
                    id="quote-company"
                    name="company"
                    autoComplete="organization"
                    className="min-h-[50px] border border-field-border rounded-input px-3.5 text-base text-ink bg-white focus:outline-none focus:border-navy"
                  />
                </div>
                <div className="flex-[1_1_200px] flex flex-col gap-2">
                  <label htmlFor="quote-flyers" className="font-heading text-sm font-semibold">
                    Number of flyers
                  </label>
                  <input
                    type="number"
                    id="quote-flyers"
                    name="flyers"
                    min={1000}
                    step={100}
                    placeholder="e.g. 1000"
                    value={flyers}
                    onChange={(e) => setFlyers(e.target.value)}
                    className="min-h-[50px] border border-field-border rounded-input px-3.5 text-base text-ink bg-white focus:outline-none focus:border-navy"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="quote-suburb" className="font-heading text-sm font-semibold">
                  Suburb
                </label>
                <input
                  type="text"
                  id="quote-suburb"
                  name="suburb"
                  placeholder={suburbHint}
                  value={suburb}
                  onChange={(e) => setSuburb(e.target.value)}
                  className="min-h-[50px] border border-field-border rounded-input px-3.5 text-base text-ink bg-white focus:outline-none focus:border-navy"
                />
              </div>
              <button
                type="submit"
                className="press min-h-[54px] rounded-btn bg-cta text-ink font-heading font-bold text-base hover:bg-cta-hover transition-colors disabled:opacity-50 mt-1"
              >
                Get a free quote
              </button>
              <p className="m-0 text-[13px] leading-snug text-muted text-center">No spam. We&rsquo;ll only contact you about your quote.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
