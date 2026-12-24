"use client";

import Link from "next/link";
import { useState } from "react";
import { MAP_HEIGHT, MAP_WIDTH, SUBURBS, SURROUNDS } from "./suburbMapData";

const pagePath = (name: string) => `/melbourne/flyer-distribution-${name.toLowerCase().replace(/ /g, "-")}`;

/**
 * Suburb search, map and list, all in step: searching or hovering lights up the
 * same suburb in both. The list carries the real text and links, so the map is
 * hidden from assistive tech and kept out of the tab order.
 */
export default function SuburbFinder({ title, intro, titleId = "suburbs-title" }: { title?: string; intro?: React.ReactNode; titleId?: string }) {
  const [q, setQ] = useState("");
  const [hover, setHover] = useState<string | null>(null);
  const query = q.trim().toLowerCase();
  const hits = query ? SUBURBS.filter((s) => s.name.toLowerCase().includes(query)).map((s) => s.name) : [];
  const exact = SUBURBS.find((s) => s.name.toLowerCase() === query)?.name;
  const isOn = (name: string) => hover === name || hits.includes(name);
  const message = !query
    ? "Or find it on the map."
    : exact
      ? `Yes, we deliver in ${exact}.`
      : hits.length
        ? `Yes, we deliver in ${hits.slice(0, 3).join(", ")}.`
        : "Not on our list yet. Call 0402 824 070 and ask.";
  const tip = SUBURBS.find((s) => s.name === (hover ?? exact));

  return (
    <div className="flex flex-col gap-[clamp(32px,3.6vw,52px)]">
      <div className="flex flex-wrap items-end justify-between gap-x-[72px] gap-y-7">
        <div className={title || intro ? "flex flex-[1_1_400px] flex-col gap-5" : "hidden"}>
          {title && <h2 id={titleId} className="m-0 font-display text-[clamp(34px,4.3vw,60px)] leading-[1.04]">{title}</h2>}
          {intro && <p className="m-0 max-w-[720px] text-[17px] leading-[1.65] text-[#D3E6E6] [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4">{intro}</p>}
        </div>
        <div className="flex min-w-[min(300px,100%)] flex-[0_1_420px] flex-col gap-2">
          <label htmlFor={`${titleId}-search`} className="text-[15px] font-semibold">Check your suburb</label>
          <input id={`${titleId}-search`} value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" placeholder="Camberwell" className="h-14 rounded-input bg-white px-4 text-[17px] text-ink" />
          <p aria-live="polite" className="m-0 min-h-[26px] text-[15px]">{message}</p>
        </div>
      </div>

      <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="relative overflow-hidden rounded-card bg-[#0E6A72]" onMouseLeave={() => setHover(null)}>
          <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} aria-hidden="true" className="block h-auto w-full">
            <path d={SURROUNDS} fill="#0A4C4C" stroke="#0E5F5E" strokeWidth="1" />
            <text x="118" y="600" textAnchor="middle" fill="#BFE0E2" fontSize="17" fontStyle="italic">
              <tspan x="118">Port Phillip</tspan>
              <tspan x="118" dy="21">Bay</tspan>
            </text>
            {SUBURBS.map((s) => {
              const shape = (
                <path
                  d={s.d}
                  onMouseEnter={() => setHover(s.name)}
                  onClick={() => setHover(s.name)}
                  className="suburb-shape"
                  data-on={isOn(s.name) || undefined}
                />
              );
              return s.page ? (
                <Link key={s.name} href={pagePath(s.name)} tabIndex={-1} aria-label={`Flyer distribution ${s.name}`}>{shape}</Link>
              ) : (
                <g key={s.name}>{shape}</g>
              );
            })}
            <g className="suburb-labels" textAnchor="middle" fontSize="12" fontWeight="600">
              {SUBURBS.map((s) =>
                s.label ? (
                  <text key={s.name} x={s.x} y={s.y + (s.label.length > 1 ? -2 : 4)} fill={isOn(s.name) ? "#053F3F" : "#ffffff"}>
                    {s.label.map((line, i) => (
                      <tspan key={line} x={s.x} dy={i ? 14 : 0}>{line}</tspan>
                    ))}
                  </text>
                ) : null,
              )}
            </g>
          </svg>
          {tip && (
            <span
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-input bg-ink px-3 py-1.5 text-[15px] font-semibold text-white"
              style={{ left: `clamp(90px, ${(tip.x / MAP_WIDTH) * 100}%, calc(100% - 90px))`, top: `max(40px, calc(${(tip.y / MAP_HEIGHT) * 100}% - 20px))` }}
              aria-hidden="true"
            >
              {tip.name}
            </span>
          )}
        </div>

        <ul className="m-0 list-none columns-2 gap-x-5 p-0 text-[16px] leading-[1.35] sm:columns-3 lg:columns-2">
          {SUBURBS.map((s) => {
            const cls = `-ml-1.5 inline-block rounded-sm px-1.5 py-[1px] transition-colors ${isOn(s.name) ? "bg-white text-teal-deep" : query ? "text-[#9CC2C1]" : "text-white"}`;
            return (
              <li key={s.name} className="break-inside-avoid py-[2px]" onMouseEnter={() => setHover(s.name)} onMouseLeave={() => setHover(null)}>
                {s.page ? (
                  <Link href={pagePath(s.name)} className={`${cls} underline decoration-white/35 underline-offset-4 hover:decoration-current`}>{s.name}</Link>
                ) : (
                  <span className={cls}>{s.name}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <p className="m-0 text-[14px] text-[#B9D6D5]">Suburb outlines simplified from PSMA Administrative Boundaries, data.gov.au.</p>
    </div>
  );
}
