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

// Mock node list: har node ki alag detail, Java control plane baad me
// /api/v1/nodes se yahi shape dega.
export const mockEdgeNodes = [
  { id: 'mumbai', city: 'Mumbai', region: 'ap-south-1', health: 'Operational', p95: 12, p95Delta: '-3ms', requestsK: 486, trafficShare: '39.2% of global edge traffic', cpu: 42, cpuLabel: 'Normal Load', uptime: '99.99%', workers: '14 edge workers · anycast v4/v6', pop: 'bom-02', vip: '198.51.100.21', origin: 'origin-ap-01.acme.io', cacheHit: '96.1% (local SSD)', cpuSeries: [30,32,31,34,36,35,38,40,39,41,42], latSeries: [18,17,16,15,15,14,13,13,12,12,12], events: [['Cache hit ratio above 96%','12m ago'],['Auto-scaled +2 edge workers','48m ago'],['BGP anycast route converged','2h ago']] },
  { id: 'delhi', city: 'Delhi', region: 'ap-south-2', health: 'Operational', p95: 18, p95Delta: '-1ms', requestsK: 214, trafficShare: '17.3% of global edge traffic', cpu: 51, cpuLabel: 'Normal Load', uptime: '99.97%', workers: '10 edge workers · anycast v4/v6', pop: 'del-01', vip: '198.51.100.22', origin: 'origin-ap-01.acme.io', cacheHit: '94.8% (local SSD)', cpuSeries: [38,40,42,41,44,46,45,48,50,49,51], latSeries: [24,23,22,21,20,20,19,19,18,18,18], events: [['Traffic peak handled','26m ago'],['TLS session tickets rotated','1h ago'],['BGP anycast route converged','3h ago']] },
  { id: 'singapore', city: 'Singapore', region: 'ap-southeast-1', health: 'Operational', p95: 24, p95Delta: '+2ms', requestsK: 148, trafficShare: '11.9% of global edge traffic', cpu: 47, cpuLabel: 'Normal Load', uptime: '99.98%', workers: '9 edge workers · anycast v4/v6', pop: 'sin-03', vip: '198.51.100.23', origin: 'origin-ap-02.acme.io', cacheHit: '95.3% (local SSD)', cpuSeries: [35,36,38,37,40,42,41,44,45,46,47], latSeries: [28,27,27,26,25,25,24,24,24,24,24], events: [['Origin shield warmed','18m ago'],['Auto-scaled +1 edge worker','1h ago'],['BGP anycast route converged','4h ago']] },
  { id: 'frankfurt', city: 'Frankfurt', region: 'eu-central-1', health: 'Operational', p95: 41, p95Delta: '+4ms', requestsK: 312, trafficShare: '25.2% of global edge traffic', cpu: 63, cpuLabel: 'Elevated Load', uptime: '99.98%', workers: '12 edge workers · anycast v4/v6', pop: 'fra-05', vip: '198.51.100.24', origin: 'origin-eu-01.acme.io', cacheHit: '93.6% (local SSD)', cpuSeries: [48,50,52,54,53,56,58,57,60,62,63], latSeries: [52,50,49,47,46,45,44,43,42,41,41], events: [['CPU above 60% for 10m','9m ago'],['Auto-scaled +3 edge workers','37m ago'],['BGP anycast route converged','2h ago']] },
  { id: 'london', city: 'London', region: 'eu-west-2', health: 'Operational', p95: 36, p95Delta: '-2ms', requestsK: 186, trafficShare: '15.0% of global edge traffic', cpu: 55, cpuLabel: 'Normal Load', uptime: '99.96%', workers: '10 edge workers · anycast v4/v6', pop: 'lhr-02', vip: '198.51.100.25', origin: 'origin-eu-01.acme.io', cacheHit: '94.1% (local SSD)', cpuSeries: [42,44,43,46,48,47,50,52,53,54,55], latSeries: [44,43,42,41,40,39,38,37,37,36,36], events: [['Cache purge completed','15m ago'],['TLS session tickets rotated','2h ago'],['BGP anycast route converged','5h ago']] },
  { id: 'virginia', city: 'Virginia', region: 'us-east-1', health: 'Degraded · High CPU', p95: 88, p95Delta: '+24ms', requestsK: 442, trafficShare: '35.6% of global edge traffic', cpu: 78, cpuLabel: 'High Load', uptime: '99.92%', workers: '12 edge workers · anycast v4/v6', pop: 'iad-04', vip: '198.51.100.14', origin: 'origin-us-01.acme.io', cacheHit: '91.4% (local SSD)', cpuSeries: [52,55,58,62,66,70,74,76,78,79,78], latSeries: [48,52,55,60,64,68,72,76,80,84,88], events: [['CPU threshold (75%) exceeded','4m ago'],['Auto-scaled +4 edge workers','11m ago'],['BGP anycast route converged','1h ago']] },
];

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
