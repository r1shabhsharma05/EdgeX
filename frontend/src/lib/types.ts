// API contract types. These mirror the planned backend endpoints
// (GET /api/v1/dashboard/overview, /nodes, /analytics/traffic,
// /analytics/cache, /origins, /events). The UI only ever sees these
// shapes, never raw mock objects.

export interface OverviewKpis {
  totalRequests: number;
  requestsDeltaPct: number;
  cacheHitRatio: number; // 0..1
  cacheHitDeltaPct: number;
  bandwidthSavedBytes: number;
  bandwidthDeltaPct: number;
  p95LatencyMs: number;
  p95DeltaMs: number;
  sparkline: number[];
}

export type NodeStatus = "healthy" | "degraded" | "down";

export interface EdgeNode {
  id: string;
  name: string;
  city: string;
  region: string;
  code: string; // cloud-style region code, e.g. ap-south-1
  status: NodeStatus;
  latencyMs: number;
  requests: number;
  uptimePct: number;
  cacheHitRatio: number;
  cpuPercent: number;
  sparkline: number[];
  // Position on the overview map, percent of map width/height.
  mapX: number;
  mapY: number;
}

export interface TrafficPoint {
  time: string;
  requests: number; // requests per second
  cacheHits: number;
  cacheMisses: number;
}

export interface CacheStatus {
  hitRatio: number;
  missRatio: number;
  byType: { label: string; hitRatio: number }[];
  ttlSeconds: number;
  purgePending: boolean;
}

export interface TopLocation {
  code: string;
  label: string;
  requests: number;
  hitRatio: number;
  p95Ms: number;
}

export interface Origin {
  host: string;
  status: "healthy" | "degraded";
  uptimePct: number;
  latencyMs: number;
}

export interface RecentEvent {
  title: string;
  detail: string;
  ago: string;
  ok: boolean;
}
