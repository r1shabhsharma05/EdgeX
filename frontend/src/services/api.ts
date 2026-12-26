import { mockEdgeNetwork, mockEdgeNodes, mockOverview, mockSettingsProfile, mockCacheRules, mockOrigins, mockSslTls, mockLogExplorer, mockAnalytics, mockWaf } from './mock';

// Service layer: pages call these functions, never mock data directly.
// Backend unit me sirf andar fetch('/api/v1/...') lagega, UI same rahegi.
export async function getOverview() {
  return mockOverview;
}

export async function getEdgeNetwork() {
  return mockEdgeNetwork;
}

export async function getEdgeNodes() {
  return mockEdgeNodes;
}

export async function getSettingsProfile() {
  return mockSettingsProfile;
}

export async function getCacheRules() {
  return mockCacheRules;
}

export async function getOrigins() {
  return mockOrigins;
}

export async function getSslTls() {
  return mockSslTls;
}

export async function getLogExplorer() {
  return mockLogExplorer;
}

export async function getAnalytics() {
  return mockAnalytics;
}

export async function getWaf() {
  return mockWaf;
}

let lastThroughput = 18.4;
export async function getThroughputPoint() {
  // Mock live point; backend pe ye /api/v1/analytics/throughput hoga.
  lastThroughput = Math.max(10, Math.min(24, lastThroughput + (Math.random() - 0.42)));
  return { reqPerSecK: Number(lastThroughput.toFixed(1)) };
}
