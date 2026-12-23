// MOCK DATA — clearly fake, only for building the UI before the backend exists.
// Nothing in the UI imports this file directly. Only src/services/api.ts reads it,
// so swapping mock for real HTTP later touches one file.
import type { EdgeNode, OverviewKpis, TrafficPoint } from "../lib/types";

export const mockOverview: OverviewKpis = {
  totalRequests: 1_240_000,
  cacheHitRatio: 0.942,
  bandwidthSavedBytes: 812_000_000_000,
  activeNodes: 3,
  totalNodes: 3,
  p95LatencyMs: 38,
};

export const mockNodes: EdgeNode[] = [
  { id: "in-1", name: "india-edge-1", region: "India (Mumbai)", status: "healthy", latencyMs: 12, cacheHitRatio: 0.961, cpuPercent: 34, mapX: 68, mapY: 46 },
  { id: "eu-1", name: "eu-edge-1", region: "Europe (Frankfurt)", status: "healthy", latencyMs: 41, cacheHitRatio: 0.938, cpuPercent: 47, mapX: 50, mapY: 30 },
  { id: "us-1", name: "us-edge-1", region: "USA (Virginia)", status: "degraded", latencyMs: 88, cacheHitRatio: 0.904, cpuPercent: 71, mapX: 22, mapY: 36 },
];

export const mockTraffic: TrafficPoint[] = [
  { time: "00:00", requests: 18200, cacheHits: 16900 },
  { time: "03:00", requests: 12400, cacheHits: 11700 },
  { time: "06:00", requests: 21800, cacheHits: 20300 },
  { time: "09:00", requests: 42600, cacheHits: 40100 },
  { time: "12:00", requests: 58300, cacheHits: 54900 },
  { time: "15:00", requests: 64100, cacheHits: 60600 },
  { time: "18:00", requests: 52900, cacheHits: 49600 },
  { time: "21:00", requests: 38700, cacheHits: 36400 },
];
