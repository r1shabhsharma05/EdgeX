import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import RegionMap from "../components/RegionMap";
import { getNodes, getOverview, getTraffic } from "../services/api";
import type { EdgeNode, OverviewKpis, TrafficPoint } from "../lib/types";

// Overview = Direction A density (KPI strip, flat cards, mono numbers)
// + Direction B signature (region map hero). Chart: Recharts area chart,
// the EvilCharts Recharts-provider pattern (ECharts provider is gated
// upstream, so Recharts is the safe default — see docs/INTERVIEW-NOTES.md).

const fmtBytes = (b: number) => `${(b / 1e9).toFixed(0)} GB`;
const fmtPct = (r: number) => `${(r * 100).toFixed(1)}%`;

function Kpi({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="pop-in rounded-lg border border-[var(--border)] bg-[var(--panel)] p-4">
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="mono mt-1 text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-[var(--emerald)]">{hint}</p>
    </div>
  );
}

export default function Overview() {
  const [kpis, setKpis] = useState<OverviewKpis | null>(null);
  const [nodes, setNodes] = useState<EdgeNode[]>([]);
  const [traffic, setTraffic] = useState<TrafficPoint[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // One load, three service calls in parallel. UI never touches mock data.
    Promise.all([getOverview(), getNodes(), getTraffic()])
      .then(([o, n, t]) => { setKpis(o); setNodes(n); setTraffic(t); })
      .catch(() => setError("Could not load overview data."));
  }, []);

  if (error) return <p role="alert" className="text-sm text-[var(--red)]">{error}</p>;
  if (!kpis) return <p className="text-sm text-[var(--muted)]">Loading overview…</p>;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-[var(--muted)]">Edge network health at a glance. Mock data — backend contracts already wired.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
        <Kpi label="Total requests" value={`${(kpis.totalRequests / 1e6).toFixed(2)}M`} hint="last 24 hours" />
        <Kpi label="Cache HIT ratio" value={fmtPct(kpis.cacheHitRatio)} hint="served from edge" />
        <Kpi label="Bandwidth saved" value={fmtBytes(kpis.bandwidthSavedBytes)} hint="origin offload" />
        <Kpi label="Active nodes" value={`${kpis.activeNodes} / ${kpis.totalNodes}`} hint="all regions up" />
        <Kpi label="P95 latency" value={`${kpis.p95LatencyMs}ms`} hint="edge response" />
      </div>

      <RegionMap nodes={nodes} />

      <div className="grid gap-5 lg:grid-cols-5">
        <section aria-label="Traffic chart" className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-4 lg:col-span-3">
          <h2 className="mb-3 text-sm font-medium">Traffic — requests vs cache hits</h2>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={traffic} margin={{ top: 4, right: 8, bottom: 0, left: -12 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="time" tick={{ fill: "#9ba1a6", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9ba1a6", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#16181b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="requests" name="Requests" stroke="#fb923c" fill="rgba(251,146,60,0.14)" strokeWidth={2} isAnimationActive={false} />
              <Area type="monotone" dataKey="cacheHits" name="Cache hits" stroke="#34d399" fill="rgba(52,211,153,0.14)" strokeWidth={2} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        <section aria-label="Node health" className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-4 lg:col-span-2">
          <h2 className="mb-3 text-sm font-medium">Node health</h2>
          <ul className="flex flex-col divide-y divide-[var(--border)]">
            {nodes.map((n) => (
              <li key={n.id} className="flex items-center gap-3 py-3">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: n.status === "healthy" ? "var(--emerald)" : "var(--amber)" }} aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="mono truncate text-sm">{n.name}</p>
                  <p className="text-xs text-[var(--muted)]">{n.region} · {n.status}</p>
                </div>
                <div className="mono text-right text-xs text-[var(--muted)]">
                  <p className="text-sm text-[var(--text)]">{n.latencyMs}ms</p>
                  <p>HIT {fmtPct(n.cacheHitRatio)} · CPU {n.cpuPercent}%</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
