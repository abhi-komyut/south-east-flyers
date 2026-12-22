import Reveal from "./Reveal";

/**
 * Branded "route map" signature for the GPS proof section: a teal walked-route
 * line drawn street by street over a faint suburb grid, with letterbox-drop
 * markers and a mailbox-flag finish (echoing the logo). The line draws on
 * scroll into view and the drops pop in behind it; everything is shown
 * statically under prefers-reduced-motion. It is an illustration, labelled as
 * a sample — the real Strava recordings live on the GPS tracking page.
 */

// Letterbox-drop markers along the route, in draw order (for the staggered pop).
const DROPS = [
  [95, 70], [135, 70], [160, 102], [212, 130], [262, 130], [300, 158],
  [250, 185], [182, 185], [120, 214], [190, 250], [282, 250], [345, 276],
] as const;

export default function RouteMap({ className = "" }: { className?: string }) {
  return (
    <Reveal
      className={`route-map relative rounded-card overflow-hidden aspect-[1/0.86] ring-1 ring-navy/10 bg-[#EEF3F1] ${className}`}
    >
      <svg
        viewBox="0 0 400 344"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="A sample GPS route walked street by street across a Melbourne suburb, with a marker for each letterbox drop."
      >
        {/* suburb street grid (the map under the route) */}
        <g stroke="#10302F" strokeOpacity="0.07" strokeWidth="1">
          {[40, 95, 150, 205, 262, 318].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} />
          ))}
          {[55, 120, 185, 250, 315, 370].map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="344" />
          ))}
        </g>
        {/* two stronger "main roads" so it reads as a real map, not a tech grid */}
        <g stroke="#10302F" strokeOpacity="0.14" strokeWidth="2.5">
          <line x1="0" y1="150" x2="400" y2="150" />
          <line x1="250" y1="0" x2="250" y2="344" />
        </g>

        {/* the walked route */}
        <path
          className="route-line"
          pathLength={1}
          d="M 50 70 H 160 V 130 H 300 V 185 H 120 V 250 H 345 V 300"
          fill="none"
          stroke="#046B6B"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* letterbox drops */}
        {DROPS.map(([cx, cy], i) => (
          <circle
            key={`${cx}-${cy}`}
            className="route-drop"
            cx={cx}
            cy={cy}
            r="4"
            fill="#E97B1F"
            style={{ animationDelay: `${0.55 + i * 0.12}s` }}
          />
        ))}

        {/* start pin */}
        <g className="route-finish" style={{ animationDelay: "0.25s" }}>
          <circle cx="50" cy="70" r="7" fill="#EEF3F1" stroke="#046B6B" strokeWidth="3.5" />
        </g>

        {/* mailbox-flag finish (echoes the logo) */}
        <g className="route-finish" style={{ animationDelay: "2.2s" }}>
          <line x1="345" y1="300" x2="345" y2="280" stroke="#053F3F" strokeWidth="3" strokeLinecap="round" />
          <path d="M 345 281 h 12 l -3 4 l 3 4 h -12 z" fill="#E97B1F" />
          <circle cx="345" cy="300" r="4.5" fill="#053F3F" />
        </g>
      </svg>

      <span className="absolute left-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 font-heading text-[12px] font-semibold text-muted backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden="true" />
        Sample route · recorded on Strava
      </span>
    </Reveal>
  );
}
