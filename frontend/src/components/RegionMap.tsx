import type { EdgeNode } from "../lib/types";

// Direction B signature, used ONLY on Overview: region map hero.
// Simple SVG world outline + positioned pins instead of Leaflet:
// no tile server, no extra dependency, renders offline, and 3 fixed
// regions do not need pan/zoom. Leaflet earns its place when nodes
// become dynamic and numerous. Orange = live traffic pins (B accent),
// emerald/amber/red = node health status language (A accent rule).
const STATUS_COLOR: Record<EdgeNode["status"], string> = {
  healthy: "var(--emerald)",
  degraded: "var(--amber)",
  down: "var(--red)",
};

export default function RegionMap({ nodes }: { nodes: EdgeNode[] }) {
  return (
    <section aria-label="Edge regions map" className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--panel)]">
      <svg viewBox="0 0 1000 420" className="block h-auto w-full" role="img" aria-label="World map with edge node locations">
        {/* Stylised continents: dotted landmass feel without a map library */}
        <defs>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill="rgba(255,255,255,0.16)" />
          </pattern>
        </defs>
        <rect width="1000" height="420" fill="transparent" />
        <path d="M90 120 L300 80 L340 150 L280 210 L230 300 L180 330 L150 240 L90 200 Z" fill="url(#dots)" />
        <path d="M430 90 L620 70 L760 110 L820 190 L740 260 L660 240 L620 330 L560 300 L520 210 L440 180 Z" fill="url(#dots)" />
        <path d="M470 200 L580 200 L600 320 L520 360 L480 280 Z" fill="url(#dots)" />
        <path d="M800 300 L920 290 L940 360 L830 380 Z" fill="url(#dots)" />
        {/* Traffic arcs: origin (centre) to each region */}
        {nodes.map((n) => (
          <line key={n.id} x1="500" y1="210" x2={n.mapX * 10} y2={n.mapY * 4.2}
            stroke="rgba(251,146,60,0.35)" strokeWidth="1.5" strokeDasharray="4 5" />
        ))}
      </svg>
      {nodes.map((n) => (
        <div key={n.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.mapX}%`, top: `${n.mapY}%` }}>
          <span className="pin-pulse block h-3 w-3 rounded-full" style={{ background: "var(--orange)" }} aria-hidden />
          <span className="mono mt-1.5 flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--bg)]/90 px-2 py-1 text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: STATUS_COLOR[n.status] }} aria-hidden />
            {n.name} · {n.latencyMs}ms
          </span>
        </div>
      ))}
      <p className="absolute bottom-3 left-4 text-xs text-[var(--muted)]">Live edge regions — mock data until the control plane ships</p>
    </section>
  );
}
