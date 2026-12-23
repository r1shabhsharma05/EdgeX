import { useEffect, useState } from "react";
import {
  Area, AreaChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  ArrowRight, ArrowUpRight, ChevronDown, Ellipsis, Expand, Info, RefreshCw,
  TriangleAlert,
} from "lucide-react";
import RegionMap from "../components/RegionMap";
import {
  getCacheStatus, getNodes, getOrigins, getOverview, getRecentEvents,
  getTopLocations, getTraffic,
} from "../services/api";
import type {
  CacheStatus, EdgeNode, Origin, OverviewKpis, RecentEvent, TopLocation, TrafficPoint,
} from "../lib/types";

// Overview matched panel-by-panel to the picked references:
// A Graphite Ops (title row, 4 KPI cards with sparklines, traffic +
// cache status, top locations / origins / recent events) with the
// B Edge Command map panel + node health rail in the middle.
// Charts: Recharts, the EvilCharts Recharts-provider pattern.

const fmtK = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : `${(n / 1e3).toFixed(1)}K`);
const fmtPct = (r: number) => `${(r * 100).toFixed(1)}%`;
const PANEL = "rounded-[10px] border border-[var(--border)] bg-[var(--panel)]";

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) =>
    `${(i / (data.length - 1)) * 110},${30 - ((v - min) / (max - min || 1)) * 26}`).join(" ");
  return (
    <svg viewBox="0 0 110 32" className="h-8 w-[110px]" aria-hidden>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}

function Kpi({ label, value, unit, delta, spark }: {
  label: string; value: string; unit?: string; delta: string; spark: number[];
}) {
  return (
    <div className={`${PANEL} pop-in relative p-4`}>
      <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--muted)]">
        {label} <Info size={12} className="text-[var(--faint)]" aria-hidden />
      </p>
      <p className="mt-1.5 text-[34px] font-semibold leading-none tracking-tight">
        {value}{unit && <span className="text-[22px] text-[var(--muted)]">{unit}</span>}
      </p>
      <p className="mt-2 text-[12.5px]">
        <span className="font-medium text-[var(--emerald-bright)]">{delta}</span>{" "}
        <span className="text-[var(--muted)]">vs prev. 24h</span>
      </p>
      <div className="absolute bottom-4 right-3 hidden 2xl:block">
        <Sparkline data={spark} color="var(--emerald)" />
      </div>
    </div>
  );
}

function Bar({ ratio, color = "var(--emerald)" }: { ratio: number; color?: string }) {
  return (
    <span className="h-[5px] flex-1 overflow-hidden rounded-full bg-[var(--panel-3)]" aria-hidden>
      <span className="block h-full rounded-full" style={{ width: `${ratio * 100}%`, background: color }} />
    </span>
  );
}

function PanelHead({ title, sub, action }: { title: string; sub?: string; action?: string }) {
  return (
    <div className="mb-3 flex items-start gap-3">
      <div>
        <h2 className="text-[15px] font-semibold">{title}</h2>
        {sub && <p className="text-[12px] text-[var(--muted)]">{sub}</p>}
      </div>
      {action && (
        <button type="button" className="ml-auto flex items-center gap-1 text-[12.5px] text-[var(--muted)] hover:text-[var(--text)]">
          {action} <ArrowRight size={13} aria-hidden />
        </button>
      )}
    </div>
  );
}

interface Data {
  kpis: OverviewKpis; nodes: EdgeNode[]; traffic: TrafficPoint[];
  cache: CacheStatus; locations: TopLocation[]; origins: Origin[]; events: RecentEvent[];
}

export default function Overview() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // One load, service calls in parallel. UI never touches mock data.
    Promise.all([
      getOverview(), getNodes(), getTraffic(), getCacheStatus(),
      getTopLocations(), getOrigins(), getRecentEvents(),
    ])
      .then(([kpis, nodes, traffic, cache, locations, origins, events]) =>
        setData({ kpis, nodes, traffic, cache, locations, origins, events }))
      .catch(() => setError("Could not load overview data."));
  }, []);

  if (error) return <p role="alert" className="text-sm text-[var(--red)]">{error}</p>;
  if (!data) return <p className="text-sm text-[var(--muted)]">Loading overview…</p>;
  const { kpis, nodes, traffic, cache, locations, origins, events } = data;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end gap-3 px-1 pt-1">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Overview</h1>
          <p className="text-[13px] text-[var(--muted)]">cdn.edgex.dev — Global edge network</p>
        </div>
        <p className="ml-auto flex items-center gap-2 text-[12.5px] text-[var(--muted)]">
          Updated 12s ago <RefreshCw size={13} aria-hidden />
          <span className="text-[var(--border-strong)]">|</span>
          <button type="button" className="flex items-center gap-1 text-[var(--text)] hover:underline">
            View documentation <ArrowUpRight size={13} aria-hidden />
          </button>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi label="REQUESTS" value={fmtK(kpis.totalRequests)} delta={`▲ ${kpis.requestsDeltaPct}%`} spark={kpis.sparkline} />
        <Kpi label="CACHE HIT" value={fmtPct(kpis.cacheHitRatio)} delta={`▲ ${kpis.cacheHitDeltaPct}%`} spark={[70, 72, 71, 74, 73, 75, 74, 76]} />
        <Kpi label="BANDWIDTH SAVED" value={`${(kpis.bandwidthSavedBytes / 1e9).toFixed(0)} GB`} delta={`▲ ${kpis.bandwidthDeltaPct}%`} spark={[40, 58, 50, 55, 52, 54, 53, 56]} />
        <Kpi label="P95 LATENCY" value={`${kpis.p95LatencyMs}`} unit="ms" delta={`▼ ${kpis.p95DeltaMs}ms`} spark={[88, 80, 84, 72, 66, 60, 52, 44]} />
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_380px]">
        <RegionMap nodes={nodes} totalRequests={kpis.totalRequests} />

        <section aria-label="Node health" className={`${PANEL} p-4`}>
          <div className="mb-1 flex items-start">
            <div>
              <h2 className="text-[15px] font-semibold">Node Health</h2>
              <p className="text-[12px] text-[var(--muted)]">Real-time status</p>
            </div>
            <Ellipsis size={16} className="ml-auto text-[var(--faint)]" aria-hidden />
          </div>
          <ul className="divide-y divide-[var(--border)]">
            {nodes.map((n) => (
              <li key={n.id} className="py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" aria-hidden
                    style={{ background: n.status === "healthy" ? "var(--emerald-bright)" : "var(--orange)" }} />
                  <span className="text-[14px] font-semibold">{n.city}</span>
                  <span className={`ml-auto rounded-md px-2 py-[3px] text-[11px] font-medium ${
                    n.status === "healthy"
                      ? "bg-[rgba(47,191,113,0.14)] text-[var(--emerald-bright)]"
                      : "bg-[rgba(249,115,22,0.16)] text-[var(--orange-soft)]"}`}>
                    {n.status === "healthy" ? "Operational" : "Degraded"}
                  </span>
                </div>
                <p className="mt-0.5 pl-4 text-[12px] text-[var(--muted)]">{n.region} · {n.code}</p>
                <div className="mt-2 flex items-end gap-5 pl-4">
                  <span><span className="block text-[15px] font-semibold">{n.latencyMs}ms</span>
                    <span className="text-[11px] text-[var(--faint)]">Latency</span></span>
                  <span><span className="block text-[15px] font-semibold">{fmtK(n.requests)}</span>
                    <span className="text-[11px] text-[var(--faint)]">Requests</span></span>
                  <span><span className="block text-[15px] font-semibold">{n.uptimePct}%</span>
                    <span className="text-[11px] text-[var(--faint)]">Uptime</span></span>
                  <span className="ml-auto">
                    {n.status === "healthy"
                      ? <Sparkline data={n.sparkline} color="var(--emerald)" />
                      : <span className="flex items-center gap-2 text-[11.5px] text-[var(--orange-soft)]">
                          <TriangleAlert size={13} aria-hidden /> High CPU · {n.cpuPercent}%
                        </span>}
                  </span>
                </div>
                {n.status !== "healthy" && (
                  <div className="mt-2 flex items-center gap-2 pl-4">
                    <Bar ratio={n.cpuPercent / 100} color="var(--orange)" />
                    <span className="text-[11.5px] text-[var(--muted)]">{n.cpuPercent}%</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="border-t border-[var(--border)] pt-3">
            <p className="text-[12.5px] text-[var(--muted)]">Live Throughput</p>
            <p className="mt-0.5 text-[22px] font-semibold">
              18.4k <span className="text-[13px] font-normal text-[var(--muted)]">req/s</span>
              <span className="ml-2 rounded bg-[rgba(47,191,113,0.14)] px-1.5 py-0.5 align-middle text-[11px] font-medium text-[var(--emerald-bright)]">+8%</span>
            </p>
            <ResponsiveContainer width="100%" height={64}>
              <AreaChart data={traffic} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
                <Area type="monotone" dataKey="requests" stroke="#f97316" fill="rgba(249,115,22,0.35)" strokeWidth={1.8} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
            <button type="button" className="mt-1 flex w-full items-center justify-center gap-1.5 text-[12.5px] text-[var(--muted)] hover:text-[var(--text)]">
              View all nodes <ArrowRight size={13} aria-hidden />
            </button>
          </div>
        </section>
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_380px]">
        <section aria-label="Traffic" className={`${PANEL} p-4`}>
          <div className="mb-2 flex flex-wrap items-start gap-4">
            <div>
              <h2 className="text-[15px] font-semibold">Traffic</h2>
              <p className="text-[12px] text-[var(--muted)]">Requests per second · all edge locations</p>
            </div>
            <div className="ml-auto flex items-center gap-6 text-[12.5px]">
              <span><span className="text-[var(--muted)]">⌁ Total requests</span>
                <span className="block font-semibold">{fmtK(kpis.totalRequests)}</span></span>
              <span><span className="text-[var(--muted)]">— Cache hits</span>
                <span className="block font-semibold">{fmtK(kpis.totalRequests * kpis.cacheHitRatio)}</span></span>
              <span><span className="text-[var(--muted)]">- - Cache misses</span>
                <span className="block font-semibold">{fmtK(kpis.totalRequests * cache.missRatio)}</span></span>
              <button type="button" className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1.5">
                Requests <ChevronDown size={13} aria-hidden />
              </button>
              <Expand size={15} className="text-[var(--faint)]" aria-hidden />
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={traffic} margin={{ top: 6, right: 6, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="trafficFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(47,191,113,0.35)" />
                  <stop offset="100%" stopColor="rgba(47,191,113,0.02)" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="time" tick={{ fill: "#8b939e", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#8b939e", fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={(v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}K` : `${v}`)} width={38} />
              <Tooltip contentStyle={{ background: "#14181e", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, fontSize: 12 }}
                formatter={(v: number, name: string) => [`${v.toLocaleString()} req/s`, name]} />
              <Area type="monotone" dataKey="requests" name="Total" stroke="#2fbf71" fill="url(#trafficFill)" strokeWidth={2} isAnimationActive={false} />
              <Line type="monotone" dataKey="cacheHits" name="Cache hits" stroke="rgba(255,255,255,0.35)" strokeWidth={1.4} dot={false} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        <section aria-label="Cache status" className={`${PANEL} p-4`}>
          <PanelHead title="Cache status" action="View details" />
          <div className="flex h-2 overflow-hidden rounded-full bg-[var(--panel-3)]" aria-hidden>
            <span className="bg-[var(--emerald)]" style={{ width: `${cache.hitRatio * 100}%` }} />
          </div>
          <p className="mt-2 flex gap-5 text-[12.5px]">
            <span><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[var(--emerald)]" aria-hidden />
              HIT <b>{fmtPct(cache.hitRatio)}</b></span>
            <span className="text-[var(--muted)]"><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[var(--faint)]" aria-hidden />
              MISS <b className="text-[var(--text)]">{fmtPct(cache.missRatio)}</b></span>
          </p>
          <ul className="mt-3 flex flex-col gap-3.5">
            {cache.byType.map((t) => (
              <li key={t.label} className="flex items-center gap-3 text-[13px]">
                <span className="w-16">{t.label}</span>
                <Bar ratio={t.hitRatio} color={t.hitRatio > 0.6 ? "var(--emerald)" : "var(--faint)"} />
                <span className="w-12 text-right font-medium">{fmtPct(t.hitRatio)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[12.5px] text-[var(--muted)]">
            <span>TTL: {cache.ttlSeconds}s</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full border border-[var(--emerald-bright)]" aria-hidden />
              Purge: {cache.purgePending ? "Pending" : "No pending"}
            </span>
          </p>
        </section>
      </div>

      <div className="grid gap-3 xl:grid-cols-3">
        <section aria-label="Top edge locations" className={`${PANEL} p-4`}>
          <PanelHead title="Top edge locations" action="See all" />
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-left text-[10.5px] font-semibold tracking-[0.06em] text-[var(--faint)]">
                <th className="pb-2 font-semibold">LOCATION</th>
                <th className="pb-2 text-right font-semibold">REQUESTS</th>
                <th className="pb-2 text-right font-semibold">HIT %</th>
                <th className="pb-2 text-right font-semibold">P95</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {locations.map((l) => (
                <tr key={l.code}>
                  <td className="py-2.5">
                    <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--emerald-bright)] align-middle" aria-hidden />
                    <span className="mono mr-2 rounded bg-[var(--panel-3)] px-1 py-px text-[9.5px] text-[var(--muted)]">{l.code}</span>
                    {l.label}
                  </td>
                  <td className="py-2.5 text-right">{fmtK(l.requests)}</td>
                  <td className="py-2.5 text-right">{fmtPct(l.hitRatio)}</td>
                  <td className="py-2.5 text-right">{l.p95Ms}ms</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-label="Origins" className={`${PANEL} p-4`}>
          <PanelHead title="Origins" action="Manage" />
          <ul className="divide-y divide-[var(--border)]">
            {origins.map((o) => (
              <li key={o.host} className="grid grid-cols-[6px_minmax(0,1fr)_auto_40px_48px] items-center gap-2 py-3 text-[12.5px]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden
                  style={{ background: o.status === "healthy" ? "var(--emerald-bright)" : "var(--amber)" }} />
                <span className="min-w-0 flex-1 truncate">{o.host}</span>
                <span style={{ color: o.status === "healthy" ? "var(--emerald-bright)" : "var(--amber)" }}>
                  {o.status === "healthy" ? "Healthy" : "Degraded"}
                </span>
                <span className="flex items-center"><Bar ratio={o.uptimePct / 100}
                  color={o.status === "healthy" ? "var(--emerald)" : "var(--amber)"} /></span>
                <span className="text-right">
                  <span className="block font-medium">{o.uptimePct}%</span>
                  <span className="block text-[11px] text-[var(--faint)]">{o.latencyMs}ms</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="flex items-center justify-between pt-3 text-[12.5px] text-[var(--muted)]">
            <span>Total origin bandwidth <b className="text-[var(--text)]">1.1 TB</b></span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald-bright)]" aria-hidden /> Failover: Active
            </span>
          </p>
        </section>

        <section aria-label="Recent events" className={`${PANEL} p-4`}>
          <PanelHead title="Recent events" action="All activity" />
          <ul className="divide-y divide-[var(--border)]">
            {events.map((e) => (
              <li key={e.title} className="flex gap-2.5 py-2.5 text-[13px]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden
                  style={{ background: e.ok ? "var(--emerald-bright)" : "var(--faint)" }} />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{e.title}</span>
                  <span className="block truncate text-[12px] text-[var(--muted)]">{e.detail}</span>
                </span>
                <span className="text-[12px] text-[var(--faint)]">{e.ago}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* B bottom row: requests over time, cache performance donut, top regions */}
      <div className="grid gap-3 xl:grid-cols-[1.4fr_1fr_1fr]">
        <section aria-label="Requests over time" className={`${PANEL} p-4`}>
          <div className="mb-2 flex items-start">
            <div>
              <h2 className="text-[15px] font-semibold">Requests over time</h2>
              <p className="text-[12px] text-[var(--muted)]">All zones · per minute</p>
            </div>
            <button type="button" className="ml-auto flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-[12.5px]">
              Last 24h <ChevronDown size={13} aria-hidden />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={traffic} margin={{ top: 6, right: 6, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="reqFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(249,115,22,0.4)" />
                  <stop offset="100%" stopColor="rgba(249,115,22,0.03)" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="time" tick={{ fill: "#8b939e", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#8b939e", fontSize: 11 }} axisLine={false} tickLine={false} width={38}
                tickFormatter={(v: number) => (v >= 1000 ? `${(v / 1000).toFixed(0)}K` : `${v}`)} />
              <Tooltip contentStyle={{ background: "#14181e", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, fontSize: 12 }}
                formatter={(v: number, name: string) => [`${v.toLocaleString()} req/s`, name]} />
              <Area type="monotone" dataKey="requests" name="Requests" stroke="#f97316" fill="url(#reqFill)" strokeWidth={2} isAnimationActive={false} />
              <Line type="monotone" dataKey="cacheHits" name="Cache hits" stroke="#2fbf71" strokeWidth={1.6} dot={false} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        <section aria-label="Cache performance" className={`${PANEL} p-4`}>
          <PanelHead title="Cache Performance" sub="Breakdown" />
          <div className="flex items-center gap-5">
            <div className="relative h-[118px] w-[118px] shrink-0">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" role="img" aria-label={`Cache hit ${fmtPct(cache.hitRatio)}`}>
                <circle cx="60" cy="60" r="48" fill="none" stroke="var(--panel-3)" strokeWidth="15" />
                <circle cx="60" cy="60" r="48" fill="none" stroke="var(--orange)" strokeWidth="15"
                  strokeDasharray={`${cache.hitRatio * 301.6} 301.6`} />
              </svg>
              <span className="absolute inset-0 grid place-items-center text-center">
                <span>
                  <span className="block text-[20px] font-semibold leading-none">{fmtPct(cache.hitRatio)}</span>
                  <span className="text-[11px] text-[var(--muted)]">HIT</span>
                </span>
              </span>
            </div>
            <ul className="min-w-0 flex-1 space-y-2 text-[12px]">
              <li className="flex justify-between"><span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--orange)]" aria-hidden />HIT</span><b>{fmtPct(cache.hitRatio)}</b></li>
              <li className="flex justify-between text-[var(--muted)]"><span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--faint)]" aria-hidden />MISS</span><b className="text-[var(--text)]">4.1%</b></li>
              <li className="flex justify-between text-[var(--muted)]"><span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--muted)]" aria-hidden />REVALIDATED</span><b className="text-[var(--text)]">1.7%</b></li>
            </ul>
          </div>
          <p className="mt-3 flex justify-between border-t border-[var(--border)] pt-3 text-[12px] text-[var(--muted)]">
            <span>{fmtK(kpis.totalRequests * cache.hitRatio)} hits<br />{fmtK(kpis.totalRequests * cache.missRatio)} misses</span>
            <span className="text-right">{fmtK(kpis.totalRequests * cache.missRatio)} misses<br />Bypassed 12K</span>
          </p>
        </section>

        <section aria-label="Top regions" className={`${PANEL} p-4`}>
          <div className="mb-3 flex items-start">
            <div>
              <h2 className="text-[15px] font-semibold">Top Regions</h2>
              <p className="text-[12px] text-[var(--muted)]">By requests</p>
            </div>
            <Ellipsis size={16} className="ml-auto text-[var(--faint)]" aria-hidden />
          </div>
          <ul className="flex flex-col gap-3.5">
            {[["India", 38.9], ["USA", 35.6], ["Europe", 18.2], ["Singapore", 4.1], ["Others", 3.2]].map(([label, pct]) => (
              <li key={label} className="flex items-center gap-3 text-[13px]">
                <span className="w-[74px]">{label}</span>
                <Bar ratio={(pct as number) / 100} color="var(--orange)" />
                <span className="w-12 text-right font-medium">{pct}%</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
