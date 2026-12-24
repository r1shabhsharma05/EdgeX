import { mockEdgeNetwork, mockOverview, mockSettingsProfile, mockCacheRules } from './mock';

// Service layer: pages call these functions, never mock data directly.
// Backend unit me sirf andar fetch('/api/v1/...') lagega, UI same rahegi.
export async function getOverview() {
  return mockOverview;
}

export async function getEdgeNetwork() {
  return mockEdgeNetwork;
}

export async function getSettingsProfile() {
  return mockSettingsProfile;
}

export async function getCacheRules() {
  return mockCacheRules;
}

let lastThroughput = 18.4;
export async function getThroughputPoint() {
  // Mock live point; backend pe ye /api/v1/analytics/throughput hoga.
  lastThroughput = Math.max(10, Math.min(24, lastThroughput + (Math.random() - 0.42)));
  return { reqPerSecK: Number(lastThroughput.toFixed(1)) };
}
