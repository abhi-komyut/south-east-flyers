/**
 * Sample GPS route: the line, the flyer drops and the walker marker all follow
 * the page scroll (CSS view timelines, see .route-* in globals.css). Browsers
 * without scroll timelines, and prefers-reduced-motion, get the finished map.
 * Illustration only, always caption it as a sample.
 */
const POINTS = [[60,105],[415,105],[415,285],[145,285],[145,465],[415,465],[415,285],[625,285],[625,465],[415,465],[415,585],[625,585]];
const ROUTE = `M${POINTS.map((p) => p.join(" ")).join("L")}`;

function buildDrops() {
  let drops = "";
  let skips = "";
  let n = 0;
  const seen = new Set<string>();
  for (let k = 0; k < POINTS.length - 1; k++) {
    const [ax, ay] = POINTS[k];
    const [bx, by] = POINTS[k + 1];
    const len = Math.hypot(bx - ax, by - ay);
    const ux = (bx - ax) / len;
    const uy = (by - ay) / len;
    for (let d = 34; d <= len - 30; d += 22) {
      for (const side of [-1, 1]) {
        const x = Math.round(ax + ux * d - uy * 24 * side);
        const y = Math.round(ay + uy * d + ux * 24 * side);
        if (seen.has(`${x},${y}`)) continue;
        seen.add(`${x},${y}`);
        n += 1;
        if (n % 13 === 6) skips += `M${x - 5} ${y - 5}h10v10h-10z`;
        else drops += `M${x - 6} ${y - 6}h12v12h-12z`;
      }
    }
  }
  return { drops, skips };
}
const { drops: DROPS, skips: SKIPS } = buildDrops();

const COLS = [[-20, 150], [160, 240], [430, 180], [640, 100]];
const ROWS = [[-20, 110], [120, 150], [300, 150], [480, 90], [600, 80]];

export default function RouteMap({ id = "route", className = "", viewBox = "0 0 720 660", decorative = false }: { id?: string; className?: string; viewBox?: string; decorative?: boolean }) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={`block bg-[#1E5958] ${className}`}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "Sample map: a route winding through suburban streets with a mark at each letterbox" })}
    >
      <g fill="#0B4A4A">
        {ROWS.flatMap(([y, h]) => COLS.map(([x, w]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />))}
      </g>
      <rect x="455" y="325" width="130" height="100" fill="#2C6E62" />
      <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="660">
        <path className="route-line" d={ROUTE} pathLength={1} strokeDasharray="1 1" fill="none" stroke="#fff" strokeWidth="76" strokeLinecap="square" />
      </mask>
      <path className="route-line" d={ROUTE} pathLength={1} strokeDasharray="1 1" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <path d={DROPS} mask={`url(#${id}-mask)`} fill="#E97B1F" />
      <path d={SKIPS} mask={`url(#${id}-mask)`} fill="#0B4A4A" stroke="#A8CFCF" strokeWidth="2" />
      <circle cx="60" cy="105" r="13" fill="#053F3F" stroke="#fff" strokeWidth="6" />
      <circle className="route-walker" r="15" fill="#fff" stroke="#E97B1F" strokeWidth="7" />
    </svg>
  );
}
