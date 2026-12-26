// Mock data only. The supplied design screens show demo values; the Java
// control plane will serve the same shapes from /api/v1 later.
export const mockOverview = {
  source: 'mock' as const,
  requests: '1.24M',
  cacheHitRatio: '94.2%',
  nodes: '2/3',
  p95Latency: '38ms',
};

export const mockEdgeNetwork = {
  source: 'mock' as const,
  node: 'us-east-1',
  region: 'Virginia',
};

export const mockThroughputPoints = [12.1,12.8,12.4,13.0,13.5,13.2,14.1,14.6,14.2,15.0,15.4,14.9,15.8,16.2,16.9,16.4,17.3,17.8,18.9,18.1,17.6,18.0,18.2,18.4];

export const mockSettingsProfile = {
  source: 'mock' as const,
  name: 'Rishabh Sharma',
  initials: 'RS',
  email: 'rishabh@acme.io',
};

export const mockCacheRules = {
  source: 'mock' as const,
  activeRules: 7,
  hitRatio: '94.2%',
  originOffload: '91.8%',
};

export const mockOrigins = {
  source: 'mock' as const,
  configuredOrigins: 4,
  avgTtfb: '84ms',
};

export const mockSslTls = {
  source: 'mock' as const,
  activeCertificates: 6,
  tls13Share: '98.4%',
};

export const mockLogExplorer = {
  source: 'mock' as const,
  eventsIndexed: '1.24M',
  successRate: '97.8%',
};

export const mockAnalytics = {
  source: 'mock' as const,
  totalRequests: '1.24M',
  cacheEfficiency: '94.2%',
};

export const mockWaf = {
  source: 'mock' as const,
  mitigatedThreats: '42.8K',
  blockedBotTraffic: '18.4%',
};
