import { MAP_HEIGHT, MAP_WIDTH, SUBURBS, SURROUNDS, type MapSuburb } from "./suburbMapData";

type Box = { x1: number; y1: number; x2: number; y2: number };

/** Paths are one `M` followed by relative `l` pairs, so the bounds are a running sum. */
function bounds(d: string): Box {
  const n = (d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
  let x = n[0];
  let y = n[1];
  const b = { x1: x, y1: y, x2: x, y2: y };
  for (let i = 2; i + 1 < n.length; i += 2) {
    x += n[i];
    y += n[i + 1];
    b.x1 = Math.min(b.x1, x);
    b.x2 = Math.max(b.x2, x);
    b.y1 = Math.min(b.y1, y);
    b.y2 = Math.max(b.y2, y);
  }
  return b;
}

const ALL = SUBURBS.map((s) => ({ ...s, box: bounds(s.d) }));
const RATIO = 1.28;

function Label({ s, size, on }: { s: MapSuburb & { box: Box }; size: number; on: boolean }) {
  const words = s.name.split(" ");
  const x = (s.box.x1 + s.box.x2) / 2;
  const y = (s.box.y1 + s.box.y2) / 2;
  return (
    <text x={x} y={y - ((words.length - 1) * size) / 2 + size * 0.35} fontSize={size} fontWeight={on ? 700 : 600} fill={on ? "#053F3F" : "#CFE5E4"} {...(on ? { stroke: "#ffffff", strokeWidth: size * 0.36, strokeLinejoin: "round", paintOrder: "stroke" } : {})}>
      {words.map((w, i) => (
        <tspan key={w} x={x} dy={i ? size * 1.05 : 0}>{w}</tspan>
      ))}
    </text>
  );
}

/**
 * Hero map for suburb pages: the page's own suburb filled white among its
 * neighbours. Leave `suburb` out to show the whole service area.
 */
export default function SuburbHeroMap({ suburb, alt }: { suburb?: string; alt: string }) {
  const target = ALL.find((s) => s.name === suburb);
  let view = { x: -170, y: -10, w: MAP_WIDTH + 190, h: MAP_HEIGHT + 20 };
  if (target) {
    const { x1, y1, x2, y2 } = target.box;
    const w = Math.min(470, Math.max(250, Math.max(x2 - x1, (y2 - y1) * RATIO) * 2.5));
    const h = w / RATIO;
    view = { x: (x1 + x2) / 2 - w * 0.56, y: (y1 + y2) / 2 - h * 0.52, w, h };
  }
  const size = target ? view.w / 36 : 13;
  const shown = ALL.filter(({ box: b }) => b.x2 > view.x && b.x1 < view.x + view.w && b.y2 > view.y && b.y1 < view.y + view.h);
  // Place labels largest suburb first and drop any that would collide, clip or sit under the header.
  const placed: Box[] = [];
  const area = (s: { box: Box }) => (s.box.x2 - s.box.x1) * (s.box.y2 - s.box.y1);
  const labelled = [...shown]
    .sort((a, b) => Number(b === target) - Number(a === target) || area(b) - area(a))
    .filter((s) => {
      const z = s === target ? size * 1.5 : size;
      const words = s.name.split(" ");
      const w = Math.max(...words.map((t) => t.length)) * z * 0.31 + z * 0.25;
      const h = words.length * z * 0.56 + z * 0.1;
      const x = (s.box.x1 + s.box.x2) / 2;
      const y = (s.box.y1 + s.box.y2) / 2;
      const b = { x1: x - w, x2: x + w, y1: y - h, y2: y + h };
      const inside = b.x1 > view.x + view.w * (target ? 0.2 : 0) && b.x2 < view.x + view.w * 0.98 && b.y1 > view.y + view.h * 0.13 && b.y2 < view.y + view.h * 0.97;
      if (s !== target && (!inside || placed.some((q) => q.x1 < b.x2 && q.x2 > b.x1 && q.y1 < b.y2 && q.y2 > b.y1))) return false;
      placed.push(b);
      return true;
    });
  return (
    <svg viewBox={`${view.x.toFixed(1)} ${view.y.toFixed(1)} ${view.w.toFixed(1)} ${view.h.toFixed(1)}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} className="hero-map block h-full w-full bg-[#0E6A72]">
      <path d="M785 -400h900v1700h-900zM330 -400h500v405h-500z" fill="#0A4C4C" />
      <path d={SURROUNDS} fill="#0A4C4C" stroke="#0E5F5E" strokeWidth={view.w / 800} />
      {shown.map((s) => (
        <path key={s.name} d={s.d} fill={s === target ? "#ffffff" : target ? "#17706D" : "#2A8580"} stroke="#053F3F" strokeWidth={view.w / 420} strokeLinejoin="round" className={s === target ? "hero-suburb" : undefined} />
      ))}
      <g textAnchor="middle" aria-hidden="true">
        {labelled.map((s) => (
          <Label key={s.name} s={s} on={s === target} size={s === target ? size * 1.5 : size} />
        ))}
      </g>
    </svg>
  );
}
