import { Expand, Layers, MapPin, Minus, Plus } from "lucide-react";
import type { EdgeNode } from "../lib/types";

// Direction B signature panel, matched to the reference: dotted world map,
// glowing pins with label cards, orange route arcs, tabs + legend header.
// Simple SVG instead of Leaflet: no tile server, no extra dependency,
// renders offline, and 3 fixed regions do not need pan/zoom. Leaflet
// earns its place when nodes become dynamic and numerous.

const CONTINENTS = [
  // North America
  "M60 130 L150 70 L300 55 L370 95 L350 150 L300 175 L285 220 L240 250 L215 300 L185 285 L170 230 L120 215 L70 185 Z",
  // South America
  "M215 320 L275 300 L320 340 L300 430 L260 520 L235 500 L225 410 Z",
  // Europe
  "M455 95 L520 60 L590 70 L600 120 L555 150 L520 135 L500 165 L465 150 L445 120 Z",
  // Africa
  "M455 205 L545 185 L600 225 L585 330 L535 420 L495 400 L460 300 Z",
  // Asia
  "M600 70 L780 45 L920 80 L950 150 L880 190 L830 175 L800 240 L745 300 L715 250 L660 230 L620 160 Z",
  // Australia
  "M800 360 L900 340 L945 390 L905 445 L815 430 Z",
];

function pinColor(n: EdgeNode) {
  return n.status === "healthy" ? "var(--emerald-bright)" : "var(--orange)";
}

export default function RegionMap({ nodes, totalRequests }: { nodes: EdgeNode[]; totalRequests: number }) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const arcs: [string, string][] = [["us-1", "eu-1"], ["eu-1", "in-1"], ["us-1", "in-1"]];
  const W = 1000, H = 470;

  return (
    <section aria-label="Global edge network map" className="overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--panel)]">
      <div className="flex flex-wrap items-start gap-3 px-4 pt-3.5">
        <div>
          <h2 className="text-[15px] font-semibold">Global Edge Network</h2>
          <p className="text-[12px] text-[var(--muted)]">Live traffic distribution · {nodes.length} PoPs · anycast routing</p>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <div className="flex items-center rounded-lg border border-[var(--border)] p-0.5" role="group" aria-label="Map metric">
            {["Traffic", "Latency", "Errors"].map((t) => (
              <button key={t} type="button" aria-pressed={t === "Traffic"}
                className={`rounded-md px-3 py-1 text-[12.5px] ${t === "Traffic" ? "border border-[var(--orange)] font-medium text-[var(--orange-soft)]" : "text-[var(--muted)] hover:text-[var(--text)]"}`}>
                {t}
              </button>
            ))}
          </div>
          <span className="hidden items-center gap-1.5 text-[12px] text-[var(--muted)] xl:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald-bright)]" aria-hidden /> Healthy
          </span>
          <span className="hidden items-center gap-1.5 text-[12px] text-[var(--muted)] xl:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" aria-hidden /> High load
          </span>
          <button type="button" className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-[12.5px]">
            <Expand size={13} aria-hidden /> View map
          </button>
        </div>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="World map with edge node locations">
          <defs>
            <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="rgba(255,255,255,0.32)" />
            </pattern>
            <radialGradient id="glow-green">
              <stop offset="0%" stopColor="rgba(61,220,132,0.5)" />
              <stop offset="100%" stopColor="rgba(61,220,132,0)" />
            </radialGradient>
            <radialGradient id="glow-orange">
              <stop offset="0%" stopColor="rgba(249,115,22,0.55)" />
              <stop offset="100%" stopColor="rgba(249,115,22,0)" />
            </radialGradient>
          </defs>
          <g transform="translate(-30,-18) scale(1.06,0.94)">{CONTINENTS.map((d) => <path key={d.slice(0, 12)} d={d} fill="url(#dots)" />)}</g>
          {arcs.map(([a, b]) => {
            const p = byId[a], q = byId[b];
            if (!p || !q) return null;
            const x1 = (p.mapX / 100) * W, y1 = (p.mapY / 100) * H;
            const x2 = (q.mapX / 100) * W, y2 = (q.mapY / 100) * H;
            const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - Math.abs(x2 - x1) * 0.28;
            return (
              <path key={a + b} d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none"
                stroke="rgba(249,115,22,0.55)" strokeWidth="1.4" />
            );
          })}
          {nodes.map((n) => (
            <circle key={n.id} cx={(n.mapX / 100) * W} cy={(n.mapY / 100) * H} r="58"
              fill={n.status === "healthy" ? "url(#glow-green)" : "url(#glow-orange)"} />
          ))}
        </svg>

        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          {[Plus, Minus, Layers].map((Icon, i) => (
            <button key={i} type="button" aria-label={["Zoom in", "Zoom out", "Layers"][i]}
              className="grid h-7 w-7 place-items-center rounded-md border border-[var(--border)] bg-[var(--panel-2)] text-[var(--muted)] hover:text-[var(--text)]">
              <Icon size={14} aria-hidden />
            </button>
          ))}
        </div>

        {nodes.map((n) => (
          <div key={n.id} className="absolute -translate-x-1/2" style={{ left: `${n.mapX}%`, top: `${n.mapY}%` }}>
            <span className="pin-pulse mx-auto -mt-3 grid h-7 w-7 place-items-center rounded-full border-2"
              style={{ borderColor: pinColor(n), background: "rgba(10,12,15,0.75)", color: pinColor(n) }} aria-hidden>
              <MapPin size={14} fill="currentColor" />
            </span>
            <span className="mt-1.5 block whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[rgba(10,12,15,0.92)] px-2.5 py-1.5 text-center leading-tight">
              <span className="block text-[12px] font-medium">
                <span className="mono mr-1.5 rounded bg-[var(--panel-3)] px-1 py-px text-[9px] text-[var(--muted)]">
                  {n.region === "USA" ? "US" : n.region === "India" ? "IN" : "EU"}
                </span>
                {n.region}
              </span>
              <span className="block text-[12px] font-semibold" style={{ color: pinColor(n) }}>{n.latencyMs}ms</span>
            </span>
          </div>
        ))}

        <div className="absolute bottom-3 left-4 text-[12px] text-[var(--muted)]">
          <p><span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--muted)] align-middle" aria-hidden />
            Edge requests <span className="ml-3 text-[var(--text)]">{(totalRequests / 1e6).toFixed(2)}M</span></p>
          <p className="mt-1"><span className="mr-2 inline-block h-px w-3 bg-[var(--orange)] align-middle" aria-hidden />Primary routes</p>
        </div>
        <p className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[rgba(10,12,15,0.85)] px-2 py-1 text-[11.5px] text-[var(--muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald-bright)]" aria-hidden /> Updated 12s ago
        </p>
      </div>
    </section>
  );
}
