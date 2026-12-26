import { useEffect, useRef, useState } from 'react';
import { initEdgeNetwork } from './interactions';
import { useQuery } from '@tanstack/react-query';
import { getEdgeNetwork, getEdgeNodes } from '../../services/api';
import { useUiStore } from '../../store/ui';

function Sidebar() {
  return (
<aside className="w-[228px] shrink-0 min-h-[1024px] bg-surface-container-low border-r border-outline-variant flex flex-col justify-between" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div>
        
        <div className="h-14 px-gutter-lg flex items-center justify-between border-b border-outline-variant">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-7 h-7 rounded bg-nav-active border border-accent/40 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="#E87A3E" strokeWidth="2" strokeLinejoin="round" />
                <path d="M12 22V12m0 0l9-5M12 12L3 7" stroke="#E87A3E" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
            <span data-design-text-token="title-md" className="font-title text-title-md text-on-surface tracking-tight">EdgeX</span>
            <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" role="status" className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-surface-container-highest text-on-surface-variant border border-outline-variant">
              <span data-design-text-token="label-sm" className="font-label text-label-sm">PRO</span>
            </span>
          </div>
          <button type="button" aria-label="Collapse workspace menu" className="text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">keyboard_arrow_down</span>
          </button>
        </div>

        
        <div className="px-3 py-3 relative">
          <button id="sidebar-zone-btn" type="button" aria-expanded="false" aria-haspopup="menu" className="w-full flex items-center justify-between px-2.5 py-2 rounded bg-surface-container border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="flex items-center gap-gutter-sm min-w-0">
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">language</span>
              <span id="sidebar-zone-label" data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">acme-platform</span>
            </span>
            <span className="flex items-center gap-1.5 shrink-0">
              <span className="w-2 h-2 rounded-full bg-success-solid"></span>
              <span className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">keyboard_arrow_down</span>
            </span>
          </button>
          <div id="sidebar-zone-menu" className="hidden absolute left-3 right-3 top-full -mt-1 rounded-md bg-surface-container-high border border-outline-variant py-1 z-40">
            <button type="button" data-sidebar-zone="acme-platform" className="sidebar-zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active">acme-platform</button>
            <button type="button" data-sidebar-zone="api.acme.io" className="sidebar-zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">api.acme.io</button>
            <button type="button" data-sidebar-zone="cdn.acme.io" className="sidebar-zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">cdn.acme.io</button>
          </div>
        </div>

        
        <nav aria-label="Primary navigation" className="px-3 flex flex-col gap-1">
          <a href="/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">grid_view</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Overview</span>
          </a>
          <a href="/edge-network/" aria-current="page" className="flex items-center gap-2.5 px-2.5 py-2 rounded bg-nav-active text-on-nav-active border border-accent/20">
            <span className="material-symbols-outlined text-[17px] text-accent" style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden="true">public</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Edge Network</span>
          </a>
          <a href="/cache-rules/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">bolt</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Cache Rules</span>
          </a>
          <a href="/origins/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">dns</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Origins</span>
          </a>
          <a href="/ssl-tls/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">verified_user</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">SSL / TLS</span>
          </a>
          <a href="/analytics/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">bar_chart</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Analytics</span>
          </a>
          <a href="/log-explorer/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">terminal</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Log Explorer</span>
          </a>
          <a href="/waf/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">shield</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">WAF &amp; Security</span>
          </a>
          <a href="/settings/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">settings</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Settings</span>
          </a>
        </nav>
      </div>

      
      <div className="p-3 flex flex-col gap-3">
        <a href="/settings/" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="rounded-lg bg-surface-container border border-outline-variant p-3 flex flex-col gap-2 hover:bg-surface-container-high transition-colors duration-state-change">
          <div className="flex items-center justify-between">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Usage this month</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
            <div className="h-full w-[68%] rounded-full bg-accent"></div>
          </div>
          <div className="flex flex-col gap-0.5">
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface tabular-nums">312 GB / 1 TB</span>
            <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant flex items-center justify-between">
              <span>68% of Pro quota</span>
              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">arrow_forward</span>
            </span>
          </div>
        </a>

        <a href="/settings/" aria-label="Open profile and account settings" className="pt-2 border-t border-outline-variant flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center shrink-0">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">RS</span>
            </div>
            <div className="min-w-0">
              <p data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">Rishabh Sharma</p>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant truncate">rishabh@acme.io</p>
            </div>
          </div>
          <button type="button" aria-label="Account options" className="text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">more_horiz</span>
          </button>
        </a>

        <div className="flex items-center justify-between px-1">
          <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">v2.4.1</span>
          <span className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">more_horiz</span>
        </div>
      </div>
    </aside>
  );
}

export default function EdgeNetwork() {
  const started = useRef(false);
  const setScreen = useUiStore((state) => state.setScreen);
  const { data } = useQuery({ queryKey: ['edge-network'], queryFn: getEdgeNetwork });
  const { data: nodes } = useQuery({ queryKey: ['edge-nodes'], queryFn: getEdgeNodes });
  const initial = new URLSearchParams(window.location.search).get('node') || 'virginia';
  const [selectedId, setSelectedId] = useState(initial);
  const node = (nodes || []).find((n) => n.id === selectedId) || (nodes || [])[5] || {
    id: 'virginia', city: 'Virginia', region: 'us-east-1', health: 'Degraded · High CPU',
    p95: 88, p95Delta: '+24ms', requestsK: 442, trafficShare: '35.6% of global edge traffic',
    cpu: 78, cpuLabel: 'High Load', uptime: '99.92%', workers: '12 edge workers · anycast v4/v6',
    pop: 'iad-04', vip: '198.51.100.14', origin: 'origin-us-01.acme.io', cacheHit: '91.4% (local SSD)',
    cpuSeries: [52,55,58,62,66,70,74,76,78,79,78], latSeries: [48,52,55,60,64,68,72,76,80,84,88],
    events: [['CPU threshold (75%) exceeded','4m ago'],['Auto-scaled +4 edge workers','11m ago'],['BGP anycast route converged','1h ago']],
  };
  const toPath = (series: number[], max: number) =>
    series.map((v, i) => `${i === 0 ? 'M' : 'L'}${36 + i * 51.4} ${164 - (v / max) * 140}`).join(' ');
  const cpuPath = toPath(node.cpuSeries, 100);
  const cpuArea = cpuPath + ' L550 164 L36 164 Z';
  const latPath = toPath(node.latSeries, 100);
  const cpuEndY = 164 - (node.cpuSeries[node.cpuSeries.length - 1] / 100) * 140;
  useEffect(() => {
    document.title = `EdgeX — Node Detail (${node.region})`;
    document.body.className = 'bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary';
    setScreen('edge-network');
    if (!data || started.current) return;
    started.current = true;
    initEdgeNetwork();
  }, [data, setScreen, node.region]);
  return (
    <>
    <div className="min-h-[1024px] w-full flex bg-surface" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <Sidebar />


    
    <div className="flex-1 min-w-0 flex flex-col">
      
      <header className="h-14 px-gutter-lg bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <a href="/" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_back</span>
            <span data-design-text-token="label-md" className="font-label text-label-md">Overview</span>
          </a>
          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-warning-solid shrink-0"></span>
            <h1 data-design-text-token="title-md" className="font-title text-title-md text-on-surface truncate">{node.city + ' · ' + node.region}</h1>
            <span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-warning text-on-warning shrink-0">
              <span data-design-text-token="label-sm" className="font-label text-label-sm">{node.health}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span id="action-status-toast" hidden data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-success text-on-success">
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
            <span id="action-status-text" data-design-text-token="label-sm" className="font-label text-label-sm">Action completed</span>
          </span>
          <button id="purge-cache-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">bolt</span>
            <span data-design-text-token="label-md" className="font-label text-label-md">Purge Node Cache</span>
          </button>
        </div>
      </header>

      
      <main className="p-gutter-lg flex flex-col gap-gutter-md">

        
        <section aria-label="Edge node selector" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-on-surface">Edge Nodes</h2>
            <span className="font-body text-body-sm text-on-surface-variant">{(nodes || []).length} nodes · mock data</span>
          </div>
          <div role="listbox" aria-label="Select edge node" className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
            {(nodes || []).map((n) => (
              <button key={n.id} type="button" role="option" aria-selected={n.id === node.id}
                onClick={() => { setSelectedId(n.id); window.history.replaceState(null, '', `/edge-network/?node=${n.id}`); }}
                className={`min-h-[44px] text-left px-3 py-2 rounded border transition-colors duration-state-change ${n.id === node.id ? 'bg-nav-active border-accent/50 text-on-surface' : 'bg-surface-container-high border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'}`}>
                <span className="flex items-center gap-1.5 font-label text-label-md">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${n.health.startsWith('Degraded') ? 'bg-warning-solid' : 'bg-success-solid'}`}></span>
                  {n.city}
                </span>
                <span className="block font-body text-body-sm">{n.region} · {n.p95}ms</span>
              </button>
            ))}
          </div>
        </section>

        <section aria-label="Node key telemetry" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">P95 Latency</span>
              <span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" className="inline-flex items-center px-2 py-0.5 rounded bg-warning text-on-warning tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">{node.p95Delta}</span>
              </span>
            </div>
            <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target={node.p95} data-decimals="0" data-suffix="ms">{node.p95 + ("ms")}</p>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant mt-auto">Target SLA &lt; 65ms · TTFB</p>
          </article>

          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">Requests (24h)</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">+18.2%</span>
              </span>
            </div>
            <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target={node.requestsK} data-decimals="0" data-suffix="K">{node.requestsK + ("K")}</p>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant mt-auto">{node.trafficShare}</p>
          </article>

          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">CPU Utilization</span>
              <span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" className="inline-flex items-center px-2 py-0.5 rounded bg-warning text-on-warning tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">{node.cpuLabel}</span>
              </span>
            </div>
            <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target={node.cpu} data-decimals="0" data-suffix="%">{node.cpu + ("%")}</p>
            <div className="mt-auto w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div className="h-full rounded-full bg-accent bar-fill-animate" style={{ width: node.cpu + '%' }}></div>
            </div>
          </article>

          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">Uptime (30d)</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">Nominal</span>
              </span>
            </div>
            <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums">{node.uptime}</p>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant mt-auto">{node.workers}</p>
          </article>
        </section>

        
        <section aria-label="Node control actions" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Node Operations &amp; Mitigation</h2>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">{'Execute live traffic shifting, worker restarts, or cache invalidation on ' + node.region}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button type="button" data-action-msg="Diagnostics passed: 12/12 workers healthy" className="node-action-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">troubleshoot</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Run Diagnostics</span>
            </button>
            <button type="button" data-action-msg="Edge workers rolling restart queued" className="node-action-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">restart_alt</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Restart Workers</span>
            </button>
            <button type="button" data-action-msg="Traffic draining to Frankfurt (eu-central-1)" className="node-action-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-warning text-on-warning hover:opacity-90 transition-opacity duration-state-change">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">swap_horiz</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Drain Traffic</span>
            </button>
          </div>
        </section>

        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

          
          <section aria-labelledby="node-chart-heading" className="lg:col-span-7 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-4">
            <header className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="node-chart-heading" data-design-text-token="title-md" className="font-title text-title-md text-on-surface">CPU Load &amp; P95 Latency</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">{node.region + ' · 5-minute intervals (Last 24h)'}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">CPU %</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-success-solid"></span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Latency (ms)</span>
                </span>
              </div>
            </header>

            <div className="relative w-full h-[220px]">
              <svg viewBox="0 0 560 190" className="w-full h-full block overflow-visible" preserveAspectRatio="none" aria-label="CPU and Latency telemetry chart">
                <defs>
                  <linearGradient id="node-cpu-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E87A3E" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#E87A3E" stopOpacity="0" />
                  </linearGradient>
                </defs>

                
                <line x1="36" y1="24" x2="550" y2="24" stroke="#1F242E" strokeWidth="1" />
                <line x1="36" y1="74" x2="550" y2="74" stroke="#1F242E" strokeWidth="1" />
                <line x1="36" y1="124" x2="550" y2="124" stroke="#1F242E" strokeWidth="1" />
                <line x1="36" y1="164" x2="550" y2="164" stroke="#1F242E" strokeWidth="1" />

                
                <text x="28" y="28" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">100%</text>
                <text x="28" y="78" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">75%</text>
                <text x="28" y="128" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">50%</text>
                <text x="28" y="168" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">0%</text>

                
                <line x1="36" y1="74" x2="550" y2="74" stroke="#FB923C" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.55" />

                
                <path pathLength="100" className="chart-line-draw" d={latPath} fill="none" stroke="#22C55E" strokeWidth="1.7" strokeLinecap="round" />

                
                <path className="chart-area-fade" d={cpuArea} fill="url(#node-cpu-area)" />
                <path pathLength="100" className="chart-line-draw" d={cpuPath} fill="none" stroke="#E87A3E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

                
                <circle cx="550" cy={cpuEndY} r="4.5" fill="#E87A3E" stroke="#13161C" strokeWidth="2" />

                
                <text x="36" y="182" textAnchor="start" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">00:00</text>
                <text x="164" y="182" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">06:00</text>
                <text x="292" y="182" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">12:00</text>
                <text x="420" y="182" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">18:00</text>
                <text x="550" y="182" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">Now</text>
              </svg>
            </div>
          </section>

          
          <section aria-labelledby="node-events-heading" className="lg:col-span-5 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-4">
            <header className="flex items-center justify-between pb-3 border-b border-outline-variant">
              <div>
                <h2 id="node-events-heading" data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Cluster Specs &amp; Events</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">PoP hardware &amp; recent state transitions</p>
              </div>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">{node.pop}</span>
            </header>

            <div className="grid grid-cols-2 gap-3 p-3 rounded bg-surface-container-low border border-outline-variant">
              <div>
                <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Anycast VIP</p>
                <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">{node.vip}</p>
              </div>
              <div>
                <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Origin Target</p>
                <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface truncate">{node.origin}</p>
              </div>
              <div>
                <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Cache Hit Ratio</p>
                <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">{node.cacheHit}</p>
              </div>
              <div>
                <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">TLS Protocol</p>
                <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-success">TLS 1.3 · HTTP/3</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Recent Events</span>
              <div className="divide-y divide-outline-variant rounded bg-surface-container-low border border-outline-variant">
                <div className="px-3 py-2 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-warning-solid shrink-0"></span>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface truncate">{node.events[0][0]}</span>
                  </span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant shrink-0">{node.events[0][1]}</span>
                </div>
                <div className="px-3 py-2 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-success-solid shrink-0"></span>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface truncate">{node.events[1][0]}</span>
                  </span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant shrink-0">{node.events[1][1]}</span>
                </div>
                <div className="px-3 py-2 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-success-solid shrink-0"></span>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface truncate">{node.events[2][0]}</span>
                  </span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant shrink-0">{node.events[2][1]}</span>
                </div>
              </div>
            </div>
          </section>
        </div>

      </main>
    </div>
  
    </div>
    </>
  );
}
