// Service layer: the ONLY place the UI gets data from.
// Today each function returns mock data after a short delay (so loading
// states are real). When the Spring Boot control plane exists, each body
// becomes one fetch() to the endpoint named in the comment. UI unchanged.
import {
  mockCacheStatus, mockNodes, mockOrigins, mockOverview,
  mockRecentEvents, mockTopLocations, mockTraffic,
} from "../data/mock";
import type {
  CacheStatus, EdgeNode, Origin, OverviewKpis, RecentEvent, TopLocation, TrafficPoint,
} from "../lib/types";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// GET /api/v1/dashboard/overview
export async function getOverview(): Promise<OverviewKpis> {
  await delay(200);
  return mockOverview;
}

// GET /api/v1/nodes
export async function getNodes(): Promise<EdgeNode[]> {
  await delay(200);
  return mockNodes;
}

// GET /api/v1/analytics/traffic
export async function getTraffic(): Promise<TrafficPoint[]> {
  await delay(200);
  return mockTraffic;
}

// GET /api/v1/analytics/cache
export async function getCacheStatus(): Promise<CacheStatus> {
  await delay(200);
  return mockCacheStatus;
}

// GET /api/v1/analytics/locations
export async function getTopLocations(): Promise<TopLocation[]> {
  await delay(200);
  return mockTopLocations;
}

// GET /api/v1/origins
export async function getOrigins(): Promise<Origin[]> {
  await delay(200);
  return mockOrigins;
}

// GET /api/v1/events
export async function getRecentEvents(): Promise<RecentEvent[]> {
  await delay(200);
  return mockRecentEvents;
}
