import { Expand, Layers, Minus, Plus } from "lucide-react";
import { DOTS, MAP_H, MAP_W, PINS, POPS } from "../data/worldDots";

// B "Edge Command" signature panel, matched to the reference image.
// Land dots and pin positions come from real geography: dots were
// generated with dotted-map (MIT) by scripts/generate-world-dots.mjs,
// pins are lat/lng projections (Virginia, Frankfurt, Mumbai).
// viewBox crops the poles like the reference framing.
const VIEW = { x: 0, y: 4.7, w: MAP_W, h: 80 };

const ORANGE = "#f58220";
const GREEN = "#3ddc84";

type Pt = readonly [number, number, ...unknown[]];

// Curved route arc between two points, bowed upward like the reference.
function arc(a: Pt, b: Pt, bow = 0.32) {
  const [x1, y1] = a; const [x2, y2] = b;
  const mx = (x1 + x2) / 2;
  const my = Math.min(y1, y2) - Math.abs(x2 - x1) * bow;
  return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
}

const { usa, europe, india } = PINS;
const ARCS = [
  arc(usa, europe, 0.3),
  arc(usa, europe, 0.18),
  arc(europe, india, 0.34),
  arc(europe, india, 0.2),
  arc(usa, india, 0.16),
  arc(usa, POPS[5], 0.1),
  arc(europe, POPS[13], 0.12),
  arc(india, POPS[18], 0.25),
  arc(india, POPS[21], 0.3),
  arc(europe, POPS[22], 0.2),
  arc(usa, POPS[0], 0.35),
  arc(india, POPS[12], 0.15),
  arc(usa, POPS[4], 0.2),
  arc(europe, POPS[7], 0.3),
  arc(europe, POPS[16], 0.22),
  arc(india, POPS[19], 0.28),
  arc(usa, POPS[2], 0.3),
  arc(europe, POPS[14], 0.18),
];

function GreenPin({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="8" fill="url(#glow-green)" />
      <circle cx={x} cy={y} r="4.6" fill="none" stroke={GREEN} strokeOpacity="0.35" strokeWidth="0.35" />
      <circle cx={x} cy={y} r="3" fill="none" stroke={GREEN} strokeOpacity="0.55" strokeWidth="0.35" />
      <path
        d={`M${x} ${y + 2.5} C ${x - 2} ${y + 0.3} ${x - 2} ${y - 1.25} ${x - 2} ${y - 2} a2 2 0 1 1 4 0 c0 0.75 0 2.3 ${-2} 4.5 Z`}
        fill={GREEN}
      />
      <circle cx={x} cy={y - 2} r="0.85" fill="#0b0e13" />
    </g>
  );
}

function Flag({ kind }: { kind: "us" | "eu" | "in" }) {
  if (kind === "us")
    return (
      <span className="relative inline-block h-[13px] w-[19px] shrink-0 overflow-hidden rounded-[2px]" aria-hidden>
        <span className="absolute inset-0" style={{ background: "repeating-linear-gradient(#b22234 0 2px,#fff 2px 4px)" }} />
        <span className="absolute left-0 top-0 h-[7px] w-[9px] bg-[#3c3b6e]" />
      </span>
    );
  if (kind === "eu")
    return (
      <span className="grid h-[13px] w-[19px] shrink-0 place-items-center rounded-[2px] bg-[#1d3fae] text-[8px] leading-none text-[#ffd617]" aria-hidden>★</span>
    );
  return (
    <span className="relative inline-block h-[13px] w-[19px] shrink-0 overflow-hidden rounded-[2px]" aria-hidden>
      <span className="absolute inset-x-0 top-0 h-1/3 bg-[#f58220]" />
      <span className="absolute inset-x-0 top-1/3 h-1/3 bg-[#f5f5f5]" />
      <span className="absolute inset-x-0 bottom-0 h-1/3 bg-[#1a9e4b]" />
    </span>
  );
}

function Label({ left, top, flag, name, ms, msColor }: {
  left: string; top: string; flag: "us" | "eu" | "in"; name: string; ms: string; msColor: string;
}) {
  return (
    <div
      className="absolute z-10 whitespace-nowrap rounded-[10px] border border-[var(--border-strong)] bg-[#0d1016]/95 px-2 py-1.5 shadow-lg sm:px-3 sm:py-2"
      style={{ left, top }}
    >
      <p className="flex items-center gap-2 text-[14.5px] font-medium leading-tight">
        <Flag kind={flag} /> {name}
      </p>
      <p className="mt-0.5 text-[14px] font-medium leading-tight" style={{ color: msColor }}>{ms}</p>
    </div>
  );
}

export default function RegionMap() {
  return (
    <section className="relative flex min-h-[400px] flex-col overflow-hidden xl:min-h-0 rounded-[14px] border border-[var(--border)] bg-[var(--panel)]" aria-label="Global edge network map">
      <div className="flex flex-col gap-3 px-[22px] pt-[16px] min-[1400px]:flex-row min-[1400px]:items-start min-[1400px]:gap-4">
        <div>
          <h2 className="whitespace-nowrap text-[21px] font-semibold leading-tight">Global Edge Network</h2>
          <p className="mt-1 text-[13.5px] sm:whitespace-nowrap text-[var(--muted)]">Live traffic distribution · 142 PoPs · anycast routing</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 min-[1400px]:ml-auto">
          <div className="flex items-center gap-1 text-[14px]" role="group" aria-label="Map metric">
            <button type="button" aria-pressed="true" className="rounded-md border border-[var(--orange)] px-3 py-[5px] font-medium text-[var(--orange-soft)]">Traffic</button>
            <button type="button" className="px-3 py-[5px] text-[#c3cad4] hover:text-[var(--text)]">Latency</button>
            <button type="button" className="px-3 py-[5px] text-[#c3cad4] hover:text-[var(--text)]">Errors</button>
          </div>
          <span className="flex items-center gap-2 text-[13.5px] text-[#c3cad4] xl:hidden min-[1600px]:flex">
            <span className="h-2 w-2 rounded-full bg-[var(--emerald-bright)]" aria-hidden /> Healthy
          </span>
          <span className="flex items-center gap-2 text-[13.5px] text-[#c3cad4] xl:hidden min-[1600px]:flex">
            <span className="h-2 w-2 rounded-full bg-[var(--orange)]" aria-hidden /> High load
          </span>
          <button type="button" className="flex items-center gap-2 rounded-[9px] border border-[var(--border-strong)] px-3 py-[7px] text-[13.5px] hover:bg-[var(--panel-2)]">
            <Expand size={14} aria-hidden /> View map
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <defs>
            <radialGradient id="glow-orange">
              <stop offset="0%" stopColor={ORANGE} stopOpacity="0.65" />
              <stop offset="45%" stopColor={ORANGE} stopOpacity="0.22" />
              <stop offset="100%" stopColor={ORANGE} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="glow-green">
              <stop offset="0%" stopColor={GREEN} stopOpacity="0.55" />
              <stop offset="45%" stopColor={GREEN} stopOpacity="0.18" />
              <stop offset="100%" stopColor={GREEN} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Real land dots */}
          <g fill="#465262">
            {DOTS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="0.17" />
            ))}
          </g>

          {ARCS.map((d, i) => (
            <path key={i} d={d} fill="none" stroke={ORANGE} strokeWidth="0.17" strokeOpacity="0.6" />
          ))}

          {POPS.map(([x, y, c], i) => {
            const color = c === "g" ? GREEN : ORANGE;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="1.25" fill={color} opacity="0.16" />
                <circle cx={x} cy={y} r="0.45" fill={color} />
              </g>
            );
          })}

          {/* USA — big orange glow orb with rings, like the reference */}
          <circle cx={usa[0]} cy={usa[1]} r="12.5" fill="url(#glow-orange)" />
          <circle cx={usa[0]} cy={usa[1]} r="7" fill="none" stroke={ORANGE} strokeOpacity="0.4" strokeWidth="0.35" />
          <circle cx={usa[0]} cy={usa[1]} r="4.4" fill="none" stroke={ORANGE} strokeOpacity="0.55" strokeWidth="0.35" />
          <circle cx={usa[0]} cy={usa[1]} r="2" fill="#ffb066" />
          <circle cx={usa[0]} cy={usa[1]} r="1.1" fill="#ffe3c2" />

          <GreenPin x={europe[0]} y={europe[1]} />
          <GreenPin x={india[0]} y={india[1]} />
        </svg>

        <Label left="22%" top="52%" flag="us" name="USA" ms="88ms" msColor="#fb923c" />
        <Label left="46%" top="40%" flag="eu" name="Europe" ms="41ms" msColor="#3ddc84" />
        <Label left="65%" top="60%" flag="in" name="India" ms="12ms" msColor="#3ddc84" />

        <div className="absolute right-4 top-1 z-10 flex items-center gap-2">
          <button type="button" aria-label="Zoom in" className="grid h-[34px] w-[34px] place-items-center rounded-md border border-[var(--border)] bg-[#12161e]/90 text-[var(--muted)] hover:text-[var(--text)]"><Plus size={16} aria-hidden /></button>
          <button type="button" aria-label="Zoom out" className="grid h-[34px] w-[34px] place-items-center rounded-md border border-[var(--border)] bg-[#12161e]/90 text-[var(--muted)] hover:text-[var(--text)]"><Minus size={16} aria-hidden /></button>
          <button type="button" aria-label="Map layers" className="grid h-[34px] w-[34px] place-items-center rounded-md border border-[var(--border)] bg-[#12161e]/90 text-[var(--muted)] hover:text-[var(--text)]"><Layers size={16} aria-hidden /></button>
        </div>

        <div className="absolute bottom-4 left-5 z-10 hidden text-[13.5px] text-[#c3cad4] sm:block">
          <p className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--muted)]" aria-hidden />
            Edge requests <span className="ml-6 text-[var(--text)]">1.24M</span>
          </p>
          <p className="mt-1.5 flex items-center gap-2.5">
            <span className="h-px w-3 bg-[var(--muted)]" aria-hidden />
            Primary routes
          </p>
        </div>

        <span className="absolute bottom-4 right-4 z-10 hidden items-center sm:flex gap-2 rounded-full border border-[var(--border)] bg-[#12161e]/95 px-3 py-[6px] text-[12.5px] text-[#c3cad4]">
          <span className="h-2 w-2 rounded-full bg-[var(--emerald-bright)]" aria-hidden />
          Updated 12s ago
        </span>
      </div>
    </section>
  );
}
