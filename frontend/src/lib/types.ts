// API contract types. These mirror the planned backend endpoints
// (GET /api/v1/dashboard/overview, GET /api/v1/nodes, GET /api/v1/analytics/traffic).
// The UI only ever sees these shapes, never raw mock objects.

export interface OverviewKpis {
  totalRequests: number;
  cacheHitRatio: number; // 0..1
  bandwidthSavedBytes: number;
  activeNodes: number;
  totalNodes: number;
  p95LatencyMs: number;
}

export type NodeStatus = "healthy" | "degraded" | "down";

export interface EdgeNode {
  id: string;
  name: string;
  region: string;
  status: NodeStatus;
  latencyMs: number;
  cacheHitRatio: number;
  cpuPercent: number;
  // Position on the overview map, percent of map width/height.
  mapX: number;
  mapY: number;
}

export interface TrafficPoint {
  time: string;
  requests: number;
  cacheHits: number;
}
