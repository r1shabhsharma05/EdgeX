// Service layer: the ONLY place the UI gets data from.
// Today each function returns mock data after a short delay (so loading
// states are real). When the Spring Boot control plane exists, each body
// becomes one fetch() to the endpoint named in the comment. UI unchanged.
import { mockNodes, mockOverview, mockTraffic } from "../data/mock";
import type { EdgeNode, OverviewKpis, TrafficPoint } from "../lib/types";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// GET /api/v1/dashboard/overview
export async function getOverview(): Promise<OverviewKpis> {
  await delay(250);
  return mockOverview;
}

// GET /api/v1/nodes
export async function getNodes(): Promise<EdgeNode[]> {
  await delay(250);
  return mockNodes;
}

// GET /api/v1/analytics/traffic
export async function getTraffic(): Promise<TrafficPoint[]> {
  await delay(250);
  return mockTraffic;
}
