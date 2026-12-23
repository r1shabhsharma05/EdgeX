// MOCK DATA — clearly fake, only for building the UI before the backend exists.
// Nothing in the UI imports this file directly. Only src/services/api.ts reads it,
// so swapping mock for real HTTP later touches one file.
import type {
  CacheStatus, EdgeNode, Origin, OverviewKpis, RecentEvent, TopLocation, TrafficPoint,
} from "../lib/types";

export const mockOverview: OverviewKpis = {
  totalRequests: 1_240_000,
  requestsDeltaPct: 12.4,
  cacheHitRatio: 0.942,
  cacheHitDeltaPct: 1.8,
  bandwidthSavedBytes: 812_000_000_000,
  bandwidthDeltaPct: 18.1,
  p95LatencyMs: 38,
  p95DeltaMs: 6,
  sparkline: [42, 55, 48, 62, 58, 71, 66, 80, 76, 88],
};

export const mockNodes: EdgeNode[] = [
  { id: "in-1", name: "india-edge-1", city: "Mumbai", region: "India", code: "ap-south-1", status: "healthy", latencyMs: 12, requests: 486_000, uptimePct: 99.99, cacheHitRatio: 0.961, cpuPercent: 34, sparkline: [30, 34, 32, 38, 36, 40, 39, 42], mapX: 71, mapY: 52 },
  { id: "eu-1", name: "eu-edge-1", city: "Frankfurt", region: "Europe", code: "eu-central-1", status: "healthy", latencyMs: 41, requests: 312_000, uptimePct: 99.98, cacheHitRatio: 0.938, cpuPercent: 47, sparkline: [28, 36, 30, 42, 38, 34, 44, 40], mapX: 51, mapY: 34 },
  { id: "us-1", name: "us-edge-1", city: "Virginia", region: "USA", code: "us-east-1", status: "degraded", latencyMs: 88, requests: 442_000, uptimePct: 99.92, cacheHitRatio: 0.904, cpuPercent: 78, sparkline: [44, 40, 46, 38, 42, 36, 40, 34], mapX: 24, mapY: 40 },
];

// Requests per second across 24h, shaped like the reference traffic curve:
// morning peak, midday peak, afternoon peak, evening fall.
export const mockTraffic: TrafficPoint[] = [
  ["00:00", 820], ["02:00", 760], ["04:00", 840], ["05:30", 1120],
  ["07:00", 860], ["08:30", 820], ["10:00", 1280], ["11:00", 1840],
  ["12:00", 1420], ["13:00", 1180], ["14:30", 1860], ["16:00", 1240],
  ["18:00", 760], ["20:00", 700], ["21:30", 980], ["23:59", 660],
].map(([time, requests]) => ({
  time: time as string,
  requests: requests as number,
  cacheHits: Math.round((requests as number) * 0.942),
  cacheMisses: Math.round((requests as number) * 0.058),
}));

export const mockCacheStatus: CacheStatus = {
  hitRatio: 0.942,
  missRatio: 0.058,
  byType: [
    { label: "HTML", hitRatio: 0.981 },
    { label: "JS / CSS", hitRatio: 0.964 },
    { label: "Images", hitRatio: 0.937 },
    { label: "Fonts", hitRatio: 0.992 },
    { label: "API", hitRatio: 0.416 },
  ],
  ttlSeconds: 86400,
  purgePending: false,
};

export const mockTopLocations: TopLocation[] = [
  { code: "US", label: "US — Ashburn (IAD)", requests: 218_400, hitRatio: 0.951, p95Ms: 31 },
  { code: "DE", label: "DE — Frankfurt (FRA)", requests: 142_700, hitRatio: 0.948, p95Ms: 29 },
  { code: "SG", label: "SG — Singapore (SIN)", requests: 98_200, hitRatio: 0.936, p95Ms: 42 },
  { code: "GB", label: "GB — London (LHR)", requests: 87_500, hitRatio: 0.941, p95Ms: 33 },
  { code: "JP", label: "JP — Tokyo (NRT)", requests: 76_900, hitRatio: 0.929, p95Ms: 45 },
  { code: "BR", label: "BR — São Paulo (GRU)", requests: 54_100, hitRatio: 0.914, p95Ms: 52 },
];

export const mockOrigins: Origin[] = [
  { host: "origin1.edgex.dev", status: "healthy", uptimePct: 98.7, latencyMs: 27 },
  { host: "origin2.edgex.dev", status: "healthy", uptimePct: 99.2, latencyMs: 31 },
  { host: "origin-eu.edgex.dev", status: "healthy", uptimePct: 98.1, latencyMs: 38 },
  { host: "origin-asia.edgex.dev", status: "degraded", uptimePct: 91.4, latencyMs: 112 },
];

export const mockRecentEvents: RecentEvent[] = [
  { title: "Cache purged", detail: "cdn.edgex.dev/*", ago: "12m ago", ok: true },
  { title: "Routing rule updated", detail: "EU → origin-eu", ago: "1h ago", ok: false },
  { title: "New PoP enabled", detail: "GRU — São Paulo", ago: "3h ago", ok: false },
  { title: "Origin health check", detail: "All origins OK", ago: "5h ago", ok: true },
  { title: "Config deployed", detail: "v0.1.0 by R. Sharma", ago: "8h ago", ok: false },
];
