"use client";

import Image from "next/image";
import { useState } from "react";

type Logo = { src: string; alt: string; height: number };

/**
 * Client logos in a slow, looping row. Pauses on hover and with the button
 * (WCAG 2.2.2). Under prefers-reduced-motion it becomes a static wrapped row;
 * see the .logo-* rules in globals.css.
 */
export default function LogoSlider({ logos }: { logos: Logo[] }) {
  const [paused, setPaused] = useState(false);

  const row = (copy: boolean) => (
    <ul className={`logo-set ${copy ? "logo-copy" : ""}`} aria-hidden={copy || undefined}>
      {logos.map((l) => (
        <li key={l.alt} className="shrink-0">
          <Image src={l.src} alt={copy ? "" : l.alt} width={200} height={l.height} style={{ height: Math.round(l.height * 1.25), width: "auto", maxWidth: "none" }} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative">
      <div className="logo-slider">
        <div className="logo-track" style={{ animationPlayState: paused ? "paused" : undefined }}>
          {row(false)}
          {row(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play logo slider" : "Pause logo slider"}
        className="logo-toggle press absolute -top-[72px] right-[clamp(20px,4vw,48px)] h-11 w-11 items-center justify-center rounded-full border border-field-border bg-white text-ink"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M4 2l10 6-10 6z" : "M3 2h4v12H3zM9 2h4v12H9z"} />
        </svg>
      </button>
    </div>
  );
}
