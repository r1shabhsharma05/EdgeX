import { AlertTriangle, ArrowRight, ChevronDown, Info } from "lucide-react";
import RegionMap from "../components/RegionMap";

// Overview matched section-for-section to the B "Edge Command" reference:
// 4 KPI cards, Global Edge Network map + Node Health, then Requests over
// time / Cache Performance / Top Regions. Values are mock data for now
// (service layer wiring returns with the backend unit); shapes match the
// planned /api/v1 contracts.

const panel = "rounded-[14px] border border-[var(--border)] bg-[var(--panel)]";

// Smooth sparkline like the reference: thin line, soft gradient fill
// underneath, many small steps instead of a few jagged corners.
// Points are [x, y] in a 0-100 x 0-100 box, scaled to w/h.
function smoothPath(pts: Array<[number, number]>, w: number, h: number) {
  const p = pts.map(([x, y]) => [(x / 100) * w, (y / 100) * h] as const);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

let sparkId = 0;
function Spark({ points, color, w = 176, h = 52, fill = true }: {
  points: Array<[number, number]>; color: string; w?: number; h?: number; fill?: boolean;
}) {
  const id = `spark-${++sparkId}`;
  const line = smoothPath(points, w, h);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="max-w-full shrink" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {fill && <path d={`${line} L${w} ${h} L0 ${h} Z`} fill={`url(#${id})`} stroke="none" />}
      <path d={line} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// Reference-shaped series: small steps, overall rise, no big zigzags.
const REQ_SPARK: Array<[number, number]> = [
  [0, 88], [6, 82], [12, 76], [18, 58], [24, 68], [30, 80], [36, 64], [42, 54],
  [48, 60], [54, 48], [60, 40], [66, 46], [72, 36], [78, 28], [84, 34], [90, 22], [96, 26], [100, 14],
];
const CACHE_SPARK: Array<[number, number]> = [
  [0, 82], [12, 68], [24, 78], [36, 56], [48, 66], [60, 46], [72, 56], [84, 38], [100, 44],
];
const P95_GREEN: Array<[number, number]> = [
  [0, 14], [10, 20], [20, 26], [30, 32], [42, 40], [54, 46], [66, 52], [78, 58], [90, 62], [100, 66],
];
const P95_ORANGE: Array<[number, number]> = [
  [0, 30], [10, 38], [20, 44], [30, 50], [42, 58], [54, 66], [66, 72], [78, 80], [90, 84], [100, 88],
];
const NODE_SPARK_A: Array<[number, number]> = [
  [0, 58], [14, 48], [28, 54], [42, 42], [56, 50], [70, 40], [84, 46], [100, 36],
];
const NODE_SPARK_B: Array<[number, number]> = [
  [0, 62], [14, 42], [28, 56], [42, 36], [56, 52], [70, 34], [84, 48], [100, 40],
];

function Delta({ children }: { children: string }) {
  return (
    <span className="rounded-[7px] bg-[#123524] px-2.5 py-[4px] text-[13px] font-medium text-[#4ade80]">{children}</span>
  );
}

function Kpis() {
  return (
    <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 xl:grid-cols-4">
      <section className={`${panel} flex h-[150px] flex-col p-[18px_20px]`} aria-label="Requests">
        <p className="flex items-center gap-1.5 text-[15px] text-[#c3cad4]">
          Requests <Info size={14} className="text-[var(--faint)]" aria-hidden />
          <span className="ml-auto"><Delta>+12.4%</Delta></span>
        </p>
        <p className="mt-2 text-[32px] font-semibold xl:text-[38px] 2xl:text-[44px] leading-none tracking-tight">1.24M</p>
        <div className="mt-auto flex items-end justify-between gap-3">
          <p className="whitespace-nowrap pb-1 text-[13.5px] text-[#a7b0bc]">vs 1.10M yesterday</p>
          <span className="hidden min-[1700px]:block"><Spark points={REQ_SPARK} color="#f58220" w={176} h={52} /></span>
        </div>
      </section>

      <section className={`${panel} flex h-[150px] flex-col p-[18px_20px]`} aria-label="Cache hit ratio">
        <p className="flex items-center gap-1.5 text-[15px] text-[#c3cad4]">
          Cache HIT <Info size={14} className="text-[var(--faint)]" aria-hidden />
          <span className="ml-auto"><Delta>+2.1%</Delta></span>
        </p>
        <p className="mt-2 text-[32px] font-semibold xl:text-[38px] 2xl:text-[44px] leading-none tracking-tight">94.2%</p>
        <div className="mt-2.5 flex items-center gap-2" aria-hidden>
          <div className="h-[6px] flex-1 overflow-hidden rounded-full bg-[var(--panel-3)]">
            <div className="h-full w-[94%] rounded-full bg-[var(--orange)]" />
          </div>
          <span className="text-[12.5px] text-[var(--muted)]">94%</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3">
          <p className="whitespace-nowrap pb-0.5 text-[13.5px] text-[#a7b0bc]">1.17M hits · 60K misses</p>
          <span className="hidden min-[1700px]:block"><Spark points={CACHE_SPARK} color="#f58220" w={110} h={24} /></span>
        </div>
      </section>

      <section className={`${panel} flex h-[150px] flex-col p-[18px_20px]`} aria-label="Nodes">
        <p className="flex items-center gap-1.5 text-[15px] text-[#c3cad4]">
          Nodes <Info size={14} className="text-[var(--faint)]" aria-hidden />
          <span className="ml-auto rounded-[7px] bg-[#3a2410] px-2.5 py-[4px] text-[13px] font-medium text-[#fb923c]">1 degraded</span>
        </p>
        <p className="mt-2 flex items-center gap-3 text-[32px] font-semibold xl:text-[38px] 2xl:text-[44px] leading-none tracking-tight">
          2/3
          <span className="flex gap-2 pt-2.5" aria-hidden>
            <span className="h-[9px] w-[9px] rounded-full bg-[var(--emerald-bright)]" />
            <span className="h-[9px] w-[9px] rounded-full bg-[var(--emerald-bright)]" />
            <span className="h-[9px] w-[9px] rounded-full bg-[var(--orange)]" />
          </span>
        </p>
        <p className="mt-auto whitespace-nowrap text-[13.5px] text-[#a7b0bc]">Mumbai · Frankfurt · Virginia</p>
        <div className="mt-3 flex gap-4 pb-1" aria-hidden>
          {[58, 38, 48].map((w, i) => (
            <div key={i} className="h-[6px] flex-1 overflow-hidden rounded-full bg-[var(--panel-3)]">
              <div className={`h-full rounded-full ${i === 2 ? "bg-[var(--orange)]" : "bg-[var(--emerald-bright)]"}`} style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </section>

      <section className={`${panel} flex h-[150px] flex-col p-[18px_20px]`} aria-label="P95 latency">
        <p className="flex items-center gap-1.5 text-[15px] text-[#c3cad4]">
          P95 Latency <Info size={14} className="text-[var(--faint)]" aria-hidden />
          <span className="ml-auto"><Delta>-18ms</Delta></span>
        </p>
        <p className="mt-2 text-[32px] font-semibold xl:text-[38px] 2xl:text-[44px] leading-none tracking-tight">38ms</p>
        <div className="mt-auto flex items-end justify-between gap-3">
          <p className="whitespace-nowrap pb-1 text-[13.5px] text-[#a7b0bc]">TTFB · edge response</p>
          <span className="relative hidden shrink min-[1700px]:block">
            <Spark points={P95_GREEN} color="#3ddc84" w={176} h={52} />
            <span className="absolute inset-0">
              <Spark points={P95_ORANGE} color="#f58220" w={176} h={52} fill={false} />
            </span>
          </span>
        </div>
      </section>
    </div>
  );
}

type Node = {
  city: string; sub: string; status: "Operational" | "Degraded";
  latency: string; requests: string; uptime: string; spark?: Array<[number, number]>; cpu?: number;
};
const NODES: Node[] = [
  { city: "Mumbai", sub: "India · ap-south-1", status: "Operational", latency: "12ms", requests: "486K", uptime: "99.99%", spark: NODE_SPARK_A },
  { city: "Frankfurt", sub: "Europe · eu-central-1", status: "Operational", latency: "41ms", requests: "312K", uptime: "99.98%", spark: NODE_SPARK_B },
  { city: "Virginia", sub: "USA · us-east-1", status: "Degraded", latency: "88ms", requests: "442K", uptime: "99.92%", cpu: 78 },
];

function NodeHealth() {
  return (
    <section className={`${panel} flex min-h-0 flex-col p-[20px_22px]`} aria-label="Node health">
      <div className="flex items-start">
        <div>
          <h2 className="text-[20px] font-semibold leading-tight">Node Health</h2>
          <p className="mt-1 text-[13px] text-[var(--muted)]">Real-time status</p>
        </div>
        <span className="ml-auto text-[18px] font-bold leading-none tracking-widest text-[#aeb6c2]" aria-hidden>···</span>
      </div>

      {NODES.map((n, i) => (
        <div key={n.city} className={i > 0 ? "border-t border-[var(--border)]" : ""}>
          <div className="flex items-start gap-3 pb-3 pt-3">
            <span className={`mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full ${n.status === "Operational" ? "bg-[var(--emerald-bright)]" : "bg-[var(--orange)]"}`} aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="flex items-center text-[18px] font-semibold leading-tight">
                {n.city}
                <span className={`ml-auto rounded-md px-2.5 py-[4px] text-[12px] font-medium ${n.status === "Operational" ? "bg-[#123524] text-[#4ade80]" : "bg-[#3a2410] text-[#fb923c]"}`}>
                  {n.status}
                </span>
              </p>
              <p className="mt-0.5 text-[12.5px] text-[var(--muted)]">{n.sub}</p>
              <div className="mt-2.5 flex flex-wrap items-end gap-x-6 gap-y-2">
                <p className="leading-tight">
                  <span className="block text-[17px] font-semibold">{n.latency}</span>
                  <span className="text-[12px] text-[var(--muted)]">Latency</span>
                </p>
                <p className="leading-tight">
                  <span className="block text-[17px] font-semibold">{n.requests}</span>
                  <span className="text-[12px] text-[var(--muted)]">Requests</span>
                </p>
                <p className="leading-tight">
                  <span className="block text-[17px] font-semibold">{n.uptime}</span>
                  <span className="text-[12px] text-[var(--muted)]">Uptime</span>
                </p>
                {n.spark && (
                  <span className="ml-auto hidden pb-1 min-[420px]:block">
                    <Spark points={n.spark} color="#3ddc84" w={98} h={24} fill={false} />
                  </span>
                )}
                {n.cpu && (
                  <span className="w-full pb-0.5 min-[420px]:ml-auto min-[420px]:w-[118px]">
                    <span className="flex items-center gap-2" aria-hidden>
                      <span className="h-[6px] flex-1 overflow-hidden rounded-full bg-[var(--panel-3)]">
                        <span className="block h-full rounded-full bg-[var(--orange)]" style={{ width: `${n.cpu}%` }} />
                      </span>
                      <span className="text-[12px] text-[#c3cad4]">{n.cpu}%</span>
                    </span>
                    <span className="mt-1.5 flex items-center gap-1 whitespace-nowrap text-[12px] font-medium text-[#fb923c]">
                      <AlertTriangle size={12} aria-hidden /> High CPU · {n.cpu}%
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="border-t border-[var(--border)] pt-3">
        <p className="text-[14px] text-[#c3cad4]">Live Throughput</p>
        <p className="mt-1 flex items-center gap-2.5 text-[24px] font-semibold leading-none">
          18.4k <span className="text-[15px] font-normal text-[var(--muted)]">req/s</span>
          <Delta>+8%</Delta>
        </p>
        <svg viewBox="0 0 400 64" className="mt-1 h-[36px] w-full" preserveAspectRatio="none" aria-hidden>
          <path d="M0 52 L40 48 L80 50 L120 42 L160 44 L200 34 L240 38 L280 22 L320 12 L360 26 L400 30 L400 64 L0 64 Z" fill="#f58220" fillOpacity="0.28" />
          <path d="M0 52 L40 48 L80 50 L120 42 L160 44 L200 34 L240 38 L280 22 L320 12 L360 26 L400 30" fill="none" stroke="#f58220" strokeWidth="2" />
        </svg>
      </div>

      <a href="/nodes" className="mt-auto flex items-center justify-center gap-2 border-t border-[var(--border)] pt-2.5 text-[14px] font-medium hover:text-[var(--orange-soft)]">
        View all nodes <ArrowRight size={15} aria-hidden />
      </a>
    </section>
  );
}

function RequestsChart() {
  return (
    <section className={`${panel} relative p-[18px_20px]`} aria-label="Requests over time">
      <div className="flex items-start">
        <div>
          <h2 className="text-[18px] font-semibold leading-tight">Requests over time</h2>
          <p className="mt-1 text-[13px] text-[var(--muted)]">All zones · per minute</p>
        </div>
        <button type="button" className="ml-auto flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-2.5 py-[5px] text-[12.5px] text-[#c3cad4]">
          Last 24h <ChevronDown size={13} aria-hidden />
        </button>
      </div>

      <div className="absolute left-[30%] top-[64px] z-10 flex items-center gap-2 whitespace-nowrap sm:left-[46%] rounded-md border border-[var(--border-strong)] bg-[#0d1016] px-2.5 py-[5px] text-[12px]">
        <span className="h-2 w-2 rounded-full bg-[var(--orange)]" aria-hidden />
        14:20 <span className="font-semibold">86.2K req/min</span>
      </div>

      <svg viewBox="0 0 700 150" className="mt-2 h-[124px] w-full" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="req-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f58220" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#f58220" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <path d="M40 122 L120 116 L200 88 L280 94 L340 46 L400 30 L460 54 L540 80 L620 86 L700 84 L700 138 L40 138 Z" fill="url(#req-area)" />
        <path d="M40 122 L120 116 L200 88 L280 94 L340 46 L400 30 L460 54 L540 80 L620 86 L700 84" fill="none" stroke="#f58220" strokeWidth="2" />
        <path d="M40 108 L160 104 L300 100 L460 92 L580 84 L700 82" fill="none" stroke="#3ddc84" strokeWidth="1.6" strokeOpacity="0.8" />
        <line x1="400" y1="30" x2="400" y2="138" stroke="#f58220" strokeDasharray="3 4" strokeOpacity="0.7" />
        <circle cx="400" cy="30" r="4" fill="#f58220" />
      </svg>
      <div className="flex justify-between pl-10 text-[11.5px] text-[var(--faint)]" aria-hidden>
        <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>Now</span>
      </div>
      <span className="absolute left-5 top-[92px] text-[11.5px] text-[var(--faint)]" aria-hidden>1M</span>
      <span className="absolute left-5 top-[140px] text-[11.5px] text-[var(--faint)]" aria-hidden>500K</span>
      <span className="absolute bottom-[34px] left-5 text-[11.5px] text-[var(--faint)]" aria-hidden>0</span>
    </section>
  );
}

function CachePerformance() {
  // Donut: HIT 94.2% (1.17M), MISS 4.8% (60K), BYPASSED 1.0% (12K) of 1.24M total.
  const r = 56;
  const c = 2 * Math.PI * r;
  const seg = (pct: number) => `${(pct / 100) * c} ${c}`;
  return (
    <section className={`${panel} p-[18px_20px]`} aria-label="Cache performance">
      <h2 className="text-[18px] font-semibold leading-tight">Cache Performance</h2>
      <p className="mt-1 text-[13px] text-[var(--muted)]">Breakdown</p>
      <div className="mt-2 flex flex-col items-center gap-4 min-[420px]:flex-row">
        <div className="relative shrink-0">
          <svg width="136" height="136" viewBox="0 0 128 128" aria-hidden>
            <circle cx="64" cy="64" r={r} fill="none" stroke="#454c57" strokeWidth="17" strokeDasharray={seg(4.8)} transform="rotate(-90 64 64)" />
            <circle cx="64" cy="64" r={r} fill="none" stroke="#8b939e" strokeWidth="17" strokeDasharray={seg(1.0)} strokeDashoffset={-(4.8 / 100) * c} transform="rotate(-90 64 64)" />
            <circle cx="64" cy="64" r={r} fill="none" stroke="#f58220" strokeWidth="17" strokeDasharray={seg(94.2)} strokeDashoffset={-(5.8 / 100) * c} transform="rotate(-90 64 64)" />
          </svg>
          <p className="absolute inset-0 grid place-content-center text-center leading-tight">
            <span className="text-[21px] font-semibold">94.2%</span>
            <span className="text-[11px] tracking-wider text-[var(--muted)]">HIT</span>
          </p>
        </div>
        <div className="min-w-0 flex-1 text-[13.5px]">
          {[
            ["#f58220", "HIT", "94.2%"],
            ["#454c57", "MISS", "4.8%"],
            ["#8b939e", "BYPASSED", "1.0%"],
          ].map(([color, label, value]) => (
            <p key={label} className="flex items-center gap-2.5 py-[4px]">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} aria-hidden />
              <span className="text-[#c3cad4]">{label}</span>
              <span className="ml-auto font-medium">{value}</span>
            </p>
          ))}
          <div className="mt-2 flex justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-[12.5px] text-[#a7b0bc]">
            <span className="whitespace-nowrap">1.17M hits<br />60K misses</span>
            <span className="whitespace-nowrap text-right">Bypassed 12K<br />of 1.24M total</span>
          </div>
        </div>
      </div>
      <p className="mt-1.5 text-center text-[13px] text-[#c3cad4]">Cache rules</p>
    </section>
  );
}

const REGIONS: Array<[string, number]> = [
  ["India", 38.9], ["USA", 35.6], ["Europe", 18.2], ["Singapore", 4.1], ["Others", 3.2],
];

function TopRegions() {
  return (
    <section className={`${panel} p-[18px_20px]`} aria-label="Top regions">
      <div className="flex items-start">
        <div>
          <h2 className="text-[18px] font-semibold leading-tight">Top Regions</h2>
          <p className="mt-1 text-[13px] text-[var(--muted)]">By requests</p>
        </div>
        <span className="ml-auto text-[18px] font-bold leading-none tracking-widest text-[#aeb6c2]" aria-hidden>···</span>
      </div>
      <div className="mt-2">
        {REGIONS.map(([name, pct]) => (
          <div key={name} className="flex items-center gap-4 py-[6px] text-[14px]">
            <span className="w-[76px] shrink-0 text-[#c3cad4]">{name}</span>
            <span className="h-[7px] flex-1 overflow-hidden rounded-full bg-[var(--panel-3)]" aria-hidden>
              <span className="block h-full rounded-full bg-[var(--orange)]" style={{ width: `${(pct / 38.9) * 100}%` }} />
            </span>
            <span className="w-[48px] shrink-0 text-right font-medium">{pct.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </section>
  );
}


// ---- A "Graphite Ops" sections, below the B-exact first screen ----
// Same panel style/tokens so the page reads as one console. Mock values
// in the planned /api/v1 shapes until the backend unit wires services.

function SectionHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <h2 className="text-[18px] font-semibold leading-tight">{title}</h2>
      <p className="mt-1 text-[12.5px] text-[var(--muted)]">{sub}</p>
    </div>
  );
}

function TrafficChart() {
  return (
    <section className={`${panel} relative p-[18px_20px]`} aria-label="Traffic">
      <div className="flex items-start">
        <SectionHead title="Traffic" sub="Requests vs cache hits · last 24 hours" />
        <div className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-[#c3cad4]">
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[var(--orange)]" aria-hidden /> Requests</span>
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#3ddc84]" aria-hidden /> Cache hits</span>
        </div>
      </div>
      <svg viewBox="0 0 900 190" className="mt-4 h-[168px] w-full" preserveAspectRatio="none" aria-hidden>
        {[30, 75, 120, 165].map((y) => (
          <line key={y} x1="0" y1={y} x2="900" y2={y} stroke="#232a35" strokeWidth="1" />
        ))}
        <path d="M0 150 L90 138 L180 144 L270 108 L360 118 L450 74 L540 52 L630 82 L720 96 L810 104 L900 98 L900 180 L0 180 Z" fill="#f58220" fillOpacity="0.18" />
        <path d="M0 150 L90 138 L180 144 L270 108 L360 118 L450 74 L540 52 L630 82 L720 96 L810 104 L900 98" fill="none" stroke="#f58220" strokeWidth="2.2" />
        <path d="M0 158 L120 150 L240 140 L360 126 L480 96 L600 104 L720 112 L900 110" fill="none" stroke="#3ddc84" strokeWidth="1.8" strokeOpacity="0.85" />
      </svg>
      <div className="flex justify-between text-[11.5px] text-[var(--faint)]" aria-hidden>
        <span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>Now</span>
      </div>
    </section>
  );
}

const CACHE_ROWS: Array<[string, string, number, string]> = [
  ["Images", "412 GB", 86, "#f58220"],
  ["Video segments", "298 GB", 72, "#fb923c"],
  ["Static assets", "164 GB", 54, "#3ddc84"],
  ["API responses", "58 GB", 31, "#8b939e"],
];

function CacheStatus() {
  return (
    <section className={`${panel} p-[18px_20px]`} aria-label="Cache status">
      <SectionHead title="Cache status" sub="Stored at edge by content type" />
      <div className="mt-3">
        {CACHE_ROWS.map(([name, size, pct, color]) => (
          <div key={name} className="py-[7px]">
            <p className="flex items-center text-[14px]">
              <span className="text-[#c3cad4]">{name}</span>
              <span className="ml-auto font-medium">{size}</span>
            </p>
            <span className="mt-1.5 block h-[7px] overflow-hidden rounded-full bg-[var(--panel-3)]" aria-hidden>
              <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 flex justify-between border-t border-[var(--border)] pt-3 text-[12.5px] text-[var(--muted)]">
        <span>Default TTL 24h</span>
        <span>932 GB / 1.2 TB edge storage</span>
      </p>
    </section>
  );
}

const LOCATIONS: Array<[string, string, string, string]> = [
  ["Mumbai", "India · ap-south-1", "486K", "12ms"],
  ["Frankfurt", "Europe · eu-central-1", "312K", "41ms"],
  ["Virginia", "USA · us-east-1", "442K", "88ms"],
  ["Singapore", "Asia · ap-southeast-1", "51K", "46ms"],
  ["São Paulo", "Brazil · sa-east-1", "38K", "132ms"],
];

function TopLocations() {
  return (
    <section className={`${panel} p-[18px_20px]`} aria-label="Top edge locations">
      <SectionHead title="Top edge locations" sub="By requests served" />
      <div className="mt-2">
        {LOCATIONS.map(([city, sub, req, ms], i) => (
          <div key={city} className={`flex items-center gap-3 py-[9px] text-[14px] ${i > 0 ? "border-t border-[var(--border)]" : ""}`}>
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--emerald-bright)]" aria-hidden />
            <span className="min-w-0">
              <span className="block font-medium leading-tight">{city}</span>
              <span className="block text-[12px] text-[var(--muted)]">{sub}</span>
            </span>
            <span className="ml-auto text-right leading-tight">
              <span className="block font-medium">{req}</span>
              <span className="block text-[12px] text-[var(--muted)]">{ms} avg</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

const ORIGINS: Array<[string, string, number, boolean]> = [
  ["api.edgex.dev", "Primary API origin", 96, true],
  ["assets.edgex.dev", "Static assets bucket", 88, true],
  ["media.edgex.dev", "Video origin", 74, true],
  ["legacy.edgex.dev", "Legacy origin", 41, false],
];

function Origins() {
  return (
    <section className={`${panel} p-[18px_20px]`} aria-label="Origins">
      <SectionHead title="Origins" sub="Health and offload by origin" />
      <div className="mt-3">
        {ORIGINS.map(([host, sub, pct, healthy]) => (
          <div key={host} className="py-[7px]">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px]">
              <span className={`h-2 w-2 rounded-full ${healthy ? "bg-[var(--emerald-bright)]" : "bg-[var(--orange)]"}`} aria-hidden />
              <span className="font-medium">{host}</span>
              <span className="hidden text-[12.5px] text-[var(--muted)] 2xl:inline">{sub}</span>
              <span className="ml-auto whitespace-nowrap font-medium">{pct}% offload</span>
            </p>
            <span className="mt-1.5 block h-[7px] overflow-hidden rounded-full bg-[var(--panel-3)]" aria-hidden>
              <span className="block h-full rounded-full bg-[var(--orange)]" style={{ width: `${pct}%` }} />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

const EVENTS: Array<[string, string, string, string]> = [
  ["#3ddc84", "Cache purge completed", "assets.edgex.dev · 1,204 objects", "2m ago"],
  ["#fb923c", "Virginia node high CPU", "us-east-1 · 78% for 10 minutes", "14m ago"],
  ["#3ddc84", "Config deployed", "Routing rules v18 · all zones", "38m ago"],
  ["#8b939e", "Origin revalidation spike", "media.edgex.dev · TTL expiry window", "1h ago"],
  ["#3ddc84", "New PoP reporting", "Singapore · ap-southeast-1", "3h ago"],
];

function RecentEvents() {
  return (
    <section className={`${panel} p-[18px_20px]`} aria-label="Recent events">
      <SectionHead title="Recent events" sub="Deploys, purges and alerts" />
      <div className="mt-2">
        {EVENTS.map(([color, title, sub, when], i) => (
          <div key={title} className={`flex items-start gap-3 py-[9px] ${i > 0 ? "border-t border-[var(--border)]" : ""}`}>
            <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full" style={{ background: color }} aria-hidden />
            <span className="min-w-0">
              <span className="block text-[14px] font-medium leading-tight">{title}</span>
              <span className="block text-[12.5px] text-[var(--muted)]">{sub}</span>
            </span>
            <span className="ml-auto shrink-0 text-[12.5px] text-[var(--faint)]">{when}</span>
          </div>
        ))}
      </div>
    </section>
  );
}


export default function Overview() {
  return (
    <div className="flex flex-col gap-[14px]">
      <Kpis />
      <div className="grid grid-cols-1 gap-[14px] xl:h-[580px] xl:grid-cols-[minmax(0,1fr)_438px]">
        <RegionMap />
        <NodeHealth />
      </div>
      <div className="grid grid-cols-1 gap-[14px] lg:grid-cols-2 xl:h-[234px] xl:grid-cols-[1.62fr_1fr_1fr]">
        <RequestsChart />
        <CachePerformance />
        <TopRegions />
      </div>
      {/* A sections below the B-exact first screen */}
      <div className="grid grid-cols-1 gap-[14px] xl:grid-cols-[1.62fr_1fr]">
        <TrafficChart />
        <CacheStatus />
      </div>
      <div className="grid grid-cols-1 gap-[14px] lg:grid-cols-2 xl:grid-cols-3">
        <TopLocations />
        <Origins />
        <RecentEvents />
      </div>
    </div>
  );
}
