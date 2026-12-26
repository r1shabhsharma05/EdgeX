import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { initLogExplorer } from './interactions';
import { getLogExplorer } from '../../services/api';
import { useUiStore } from '../../store/ui';

// Log Explorer screen: supplied zip design exact, React stack me convert.
// Profile RS / Rishabh Sharma design me pehle se sahi hai.
export default function LogExplorer() {
  const started = useRef(false);
  const setScreen = useUiStore((state) => state.setScreen);
  const { data } = useQuery({ queryKey: ['log-explorer'], queryFn: getLogExplorer });
  useEffect(() => {
    document.title = 'EdgeX — Log Explorer';
    document.body.className = 'bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary';
    setScreen('log-explorer');
    if (!data || started.current) return;
    started.current = true;
    initLogExplorer();
  }, [data, setScreen]);
  return (
    <>

  <div className="min-h-[1024px] w-full flex bg-surface" data-stitch-vh="min-h-[1024px]===min-h-screen">

    
    <aside className="hidden lg:flex w-[228px] shrink-0 min-h-[1024px] bg-surface-container-low border-r border-outline-variant flex-col justify-between" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div>
        
        <div className="h-14 px-gutter-lg flex items-center justify-between border-b border-outline-variant">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-7 h-7 rounded bg-nav-active border border-accent/40 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="#E87A3E" strokeWidth="2" strokeLinejoin="round"></path>
                <path d="M12 22V12m0 0l9-5M12 12L3 7" stroke="#E87A3E" strokeWidth="1.6" strokeLinejoin="round"></path>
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
          <a href="/edge-network/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">public</span>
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
          <a href="/log-explorer/" aria-current="page" className="flex items-center gap-2.5 px-2.5 py-2 rounded bg-nav-active text-on-nav-active border border-accent/20">
            <span className="material-symbols-outlined text-[17px] text-accent" style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden="true">terminal</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Log Explorer</span>
          </a>
          <a href="/waf/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">shield</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">WAF & Security</span>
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
            <div className="h-full w-[68%] rounded-full bg-accent bar-fill-animate"></div>
          </div>
          <div className="flex flex-col gap-0.5">
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface tabular-nums">312 GB / 1 TB</span>
            <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant flex items-center justify-between">
              <span>68% of Pro quota</span>
              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">arrow_forward</span>
            </span>
          </div>
        </a>

        <div className="pt-2 border-t border-outline-variant flex items-center justify-between gap-2">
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
        </div>

        <div className="flex items-center justify-between px-1">
          <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">v2.4.1</span>
          <span className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">more_horiz</span>
        </div>
      </div>
    </aside>

    
    <div className="flex-1 min-w-0 flex flex-col">
      
      <header className="h-14 px-gutter-lg bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface whitespace-nowrap">Log Explorer</span>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant hidden sm:inline">/</span>
            <div className="relative hidden sm:block">
              <button id="zone-dropdown-btn" type="button" aria-expanded="false" className="inline-flex items-center gap-1 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                <span id="zone-dropdown-label" data-design-text-token="title-sm" className="font-title text-title-sm">All Zones</span>
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">keyboard_arrow_down</span>
              </button>
              <div id="zone-dropdown-menu" className="hidden absolute left-0 top-full mt-2 w-48 rounded-md bg-surface-container-high border border-outline-variant py-1 z-40">
                <button type="button" data-zone="All Zones" className="zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active">All Zones</button>
                <button type="button" data-zone="acme-platform" className="zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">acme-platform</button>
                <button type="button" data-zone="api.acme.io" className="zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">api.acme.io</button>
                <button type="button" data-zone="cdn.acme.io" className="zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">cdn.acme.io</button>
              </div>
            </div>
          </div>

          <div className="relative shrink-0">
            <button id="env-dropdown-btn" type="button" aria-expanded="false" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change">
              <span id="env-status-dot" className="w-2 h-2 rounded-full bg-success-solid"></span>
              <span id="env-dropdown-label" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Production</span>
              <span className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">keyboard_arrow_down</span>
            </button>
            <div id="env-dropdown-menu" className="hidden absolute left-0 top-full mt-2 w-40 rounded-md bg-surface-container-high border border-outline-variant py-1 z-40">
              <button type="button" data-env="Production" data-dot="bg-success-solid" className="env-option w-full text-left px-3 py-1.5 flex items-center gap-2 font-body text-body-sm text-on-surface bg-nav-active">
                <span className="w-2 h-2 rounded-full bg-success-solid"></span><span>Production</span>
              </button>
              <button type="button" data-env="Staging" data-dot="bg-warning-solid" className="env-option w-full text-left px-3 py-1.5 flex items-center gap-2 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">
                <span className="w-2 h-2 rounded-full bg-warning-solid"></span><span>Staging</span>
              </button>
              <button type="button" data-env="Development" data-dot="bg-outline" className="env-option w-full text-left px-3 py-1.5 flex items-center gap-2 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">
                <span className="w-2 h-2 rounded-full bg-outline"></span><span>Development</span>
              </button>
            </div>
          </div>
        </div>

        
        <div className="flex-1 max-w-md hidden md:block">
          <button id="global-search-trigger" type="button" aria-label="Search domains, nodes, rules" className="w-full flex items-center justify-between px-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface transition-colors duration-state-change">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">search</span>
              <span data-design-text-token="body-sm" className="font-body text-body-sm">Search domains, nodes, rules...</span>
            </span>
            <kbd data-design-text-token="mono-sm" className="font-mono text-mono-sm px-1.5 py-0.5 rounded-sm bg-surface-container-high border border-outline-variant text-on-surface-variant">⌘K</kbd>
          </button>
        </div>

        
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative hidden sm:block">
            <button id="global-time-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" aria-expanded="false" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">schedule</span>
              <span id="global-time-label" data-design-text-token="label-md" className="font-label text-label-md">Last 24 hours</span>
              <span className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">keyboard_arrow_down</span>
            </button>
            <div id="global-time-menu" className="hidden absolute right-0 top-full mt-2 w-44 rounded-md bg-surface-container-high border border-outline-variant py-1 z-40">
              <button type="button" data-time="Last 1 hour" className="time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Last 1 hour</button>
              <button type="button" data-time="Last 24 hours" className="time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active">Last 24 hours</button>
              <button type="button" data-time="Last 7 days" className="time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Last 7 days</button>
              <button type="button" data-time="Last 30 days" className="time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Last 30 days</button>
            </div>
          </div>

          <button id="refresh-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Refresh log stream" className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">refresh</span>
          </button>

          <div className="relative hidden md:block">
            <button id="notifications-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Notifications" aria-expanded="false" className="relative inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">notifications</span>
              <span id="notifications-dot" className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-accent"></span>
            </button>
            <div id="notifications-popover" className="hidden absolute right-0 top-full mt-2 w-72 rounded-md bg-surface-container-high border border-outline-variant p-3 z-40">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-outline-variant">
                <span className="font-title text-title-sm text-on-surface">Notifications</span>
                <button id="mark-all-read-btn" type="button" className="font-label text-label-sm text-accent hover:underline">Mark all read</button>
              </div>
              <div className="flex flex-col gap-2 text-body-sm font-body">
                <div className="p-2 rounded bg-surface-container border border-outline-variant">
                  <div className="text-on-surface">502 spike detected on origin-us-01</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">3m ago · IAD · 19 requests</div>
                </div>
                <div className="p-2 rounded bg-surface-container border border-outline-variant">
                  <div className="text-on-surface">Logpush S3 sink synced</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">12m ago · 142 PoPs</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <button id="help-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Documentation" aria-expanded="false" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">help</span>
            </button>
            <div id="help-popover" className="hidden absolute right-0 top-full mt-2 w-64 rounded-md bg-surface-container-high border border-outline-variant p-3 z-40">
              <div className="font-title text-title-sm text-on-surface mb-2">Query Syntax</div>
              <div className="flex flex-col gap-1.5 font-mono text-mono-sm text-on-surface-variant">
                <div>status:502 pop:IAD</div>
                <div>cache:MISS path:/api/*</div>
                <div>ray:8f91c2a04b12</div>
              </div>
            </div>
          </div>

          <button id="deploy-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">add</span>
            <span data-design-text-token="label-md" className="font-label text-label-md">Deploy</span>
          </button>

          <button id="profile-btn" type="button" aria-label="User Profile" className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center ml-1 hover:border-accent transition-colors duration-state-change">
            <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface">RS</span>
          </button>
        </div>
      </header>

      
      <main className="p-gutter-lg flex flex-col gap-gutter-md">

        
        <section aria-label="Log explorer header" className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2.5">
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">Log Explorer & Edge Stream</h1>
              <span id="stream-status-badge" data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success text-on-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>
                <span data-design-text-token="label-sm" className="font-label text-label-sm">Live tail · 142 PoPs</span>
              </span>
            </div>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Inspect real-time HTTP edge requests, cache states, upstream origin latency, and WAF decisions.</p>
          </div>
          <div className="flex items-center gap-2">
            <button id="toggle-stream-btn" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span id="stream-btn-icon" className="material-symbols-outlined text-[15px] text-accent" aria-hidden="true">pause</span>
              <span id="stream-btn-label" data-design-text-token="label-md" className="font-label text-label-md">Pause Stream</span>
            </button>
            <button id="export-logs-btn" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">download</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Export JSONL</span>
            </button>
          </div>
        </section>

        
        <section aria-label="Log metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Events Indexed (24h)</span>
            <div className="flex items-baseline gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="1.24" data-decimals="2" data-suffix="M">1.24M</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">+12.4%</span>
            </div>
          </article>
          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">2xx Success Rate</span>
            <div className="flex items-baseline gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="97.8" data-decimals="1" data-suffix="%">97.8%</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">Healthy</span>
            </div>
          </article>
          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">4xx / 5xx Error Rate</span>
            <div className="flex items-baseline gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="2.2" data-decimals="1" data-suffix="%">2.2%</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-warning">19 origin 502s</span>
            </div>
          </article>
          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Avg Edge TTFB</span>
            <div className="flex items-baseline gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="38" data-decimals="0" data-suffix="ms">38ms</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">-18ms</span>
            </div>
          </article>
        </section>

        
        <section aria-label="Log query bar" className="rounded-lg bg-surface-container border border-outline-variant p-3 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[240px]">
              <span className="material-symbols-outlined text-[16px] text-accent absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">terminal</span>
              <input id="log-query-input" type="text" placeholder="Filter by path, Ray ID, status, or hostname (e.g. /api/v2, 502, BOM)..." className="w-full pl-9 pr-3 py-2 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
            </div>
            <select id="log-pop-filter" aria-label="Filter by PoP" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-label text-label-md text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <option value="all">All PoPs (142)</option>
              <option value="BOM">BOM · Mumbai</option>
              <option value="FRA">FRA · Frankfurt</option>
              <option value="IAD">IAD · Virginia</option>
              <option value="SIN">SIN · Singapore</option>
            </select>
            <button id="run-query-btn" type="button" className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90">Run Query</button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" data-chip="all" className="log-chip px-2.5 py-1 rounded bg-nav-active text-on-nav-active border border-accent/20 font-label text-label-sm">All Events</button>
            <button type="button" data-chip="2xx" className="log-chip px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface font-label text-label-sm">2xx OK</button>
            <button type="button" data-chip="4xx" className="log-chip px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface font-label text-label-sm">4xx Client</button>
            <button type="button" data-chip="5xx" className="log-chip px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface font-label text-label-sm">5xx Origin Error</button>
            <button type="button" data-chip="MISS" className="log-chip px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface font-label text-label-sm">Cache MISS</button>
            <span id="log-visible-count" className="ml-auto font-mono text-mono-sm text-on-surface-variant">Showing 8 of 8 events</span>
          </div>
        </section>

        
        <section aria-label="Edge request logs" className="rounded-lg bg-surface-container border border-outline-variant overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Timestamp (UTC)</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Status</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Method & Path</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">PoP</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Cache</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">TTFB</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Ray ID</th>
                </tr>
              </thead>
              <tbody id="log-table-body" className="divide-y divide-outline-variant">
                <tr className="log-row cursor-pointer hover:bg-surface-container-high/60 transition-colors duration-state-change" data-status="200" data-status-group="2xx" data-pop="BOM" data-cache="HIT" data-method="GET" data-path="/v2/products/catalog.json" data-host="api.acme.io" data-ray="8f91c2a04b12-BOM" data-ttfb="12ms" data-ip="103.21.144.82" data-tls="TLSv1.3 / ECDSA P-256">
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant tabular-nums">07:35:48.104</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-success text-on-success font-mono text-mono-sm tabular-nums">200</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface"><span className="text-on-surface-variant">GET</span> /v2/products/catalog.json</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface">BOM</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm">HIT</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface tabular-nums">12ms</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant">8f91c2a04b12</td>
                </tr>

                <tr className="log-row cursor-pointer hover:bg-surface-container-high/60 transition-colors duration-state-change" data-status="502" data-status-group="5xx" data-pop="IAD" data-cache="BYPASS" data-method="POST" data-path="/v2/checkout/authorize" data-host="api.acme.io" data-ray="8f91c29f1108-IAD" data-ttfb="194ms" data-ip="54.198.22.14" data-tls="TLSv1.3 / ECDSA P-256">
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant tabular-nums">07:35:46.882</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-warning text-on-warning font-mono text-mono-sm tabular-nums">502</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface"><span className="text-on-surface-variant">POST</span> /v2/checkout/authorize</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface">IAD</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant font-label text-label-sm">BYPASS</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-warning tabular-nums">194ms</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant">8f91c29f1108</td>
                </tr>

                <tr className="log-row cursor-pointer hover:bg-surface-container-high/60 transition-colors duration-state-change" data-status="200" data-status-group="2xx" data-pop="FRA" data-cache="HIT" data-method="GET" data-path="/assets/hero-bundle.js" data-host="cdn.acme.io" data-ray="8f91c29d904c-FRA" data-ttfb="18ms" data-ip="185.44.12.91" data-tls="TLSv1.3 / ECDSA P-256">
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant tabular-nums">07:35:45.410</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-success text-on-success font-mono text-mono-sm tabular-nums">200</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface"><span className="text-on-surface-variant">GET</span> /assets/hero-bundle.js</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface">FRA</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm">HIT</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface tabular-nums">18ms</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant">8f91c29d904c</td>
                </tr>

                <tr className="log-row cursor-pointer hover:bg-surface-container-high/60 transition-colors duration-state-change" data-status="403" data-status-group="4xx" data-pop="SIN" data-cache="BYPASS" data-method="GET" data-path="/wp-login.php" data-host="acme.io" data-ray="8f91c29b4410-SIN" data-ttfb="4ms" data-ip="118.92.18.204" data-tls="TLSv1.2 / RSA 2048">
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant tabular-nums">07:35:42.190</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-warning text-on-warning font-mono text-mono-sm tabular-nums">403</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface"><span className="text-on-surface-variant">GET</span> /wp-login.php</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface">SIN</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-warning text-on-warning font-label text-label-sm">WAF BLOCK</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface tabular-nums">4ms</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant">8f91c29b4410</td>
                </tr>

                <tr className="log-row cursor-pointer hover:bg-surface-container-high/60 transition-colors duration-state-change" data-status="200" data-status-group="2xx" data-pop="BOM" data-cache="MISS" data-method="GET" data-path="/v2/users/me/preferences" data-host="api.acme.io" data-ray="8f91c298e21b-BOM" data-ttfb="64ms" data-ip="49.36.88.19" data-tls="TLSv1.3 / ECDSA P-256">
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant tabular-nums">07:35:39.775</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-success text-on-success font-mono text-mono-sm tabular-nums">200</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface"><span className="text-on-surface-variant">GET</span> /v2/users/me/preferences</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface">BOM</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant font-label text-label-sm">MISS</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface tabular-nums">64ms</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant">8f91c298e21b</td>
                </tr>

                <tr className="log-row cursor-pointer hover:bg-surface-container-high/60 transition-colors duration-state-change" data-status="304" data-status-group="2xx" data-pop="FRA" data-cache="REVALIDATED" data-method="GET" data-path="/static/styles/main.css" data-host="cdn.acme.io" data-ray="8f91c295331a-FRA" data-ttfb="15ms" data-ip="91.204.14.66" data-tls="TLSv1.3 / ECDSA P-256">
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant tabular-nums">07:35:34.019</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-success text-on-success font-mono text-mono-sm tabular-nums">304</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface"><span className="text-on-surface-variant">GET</span> /static/styles/main.css</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface">FRA</td>
                  <td className="px-4 py-2.5"><span className="px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm">REVAL</span></td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface tabular-nums">15ms</td>
                  <td className="px-4 py-2.5 font-mono text-mono-sm text-on-surface-variant">8f91c295331a</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  </div>

  
  <div id="log-drawer" className="hidden fixed inset-0 z-50 flex justify-end bg-surface/80">
    <div className="w-full max-w-md bg-surface-container-low border-l border-outline-variant min-h-[1024px] p-6 flex flex-col justify-between" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
          <div>
            <h2 id="ld-path" className="font-mono text-mono-sm text-on-surface">/v2/products/catalog.json</h2>
            <p id="ld-ray" className="font-mono text-mono-sm text-on-surface-variant">Ray ID: 8f91c2a04b12-BOM</p>
          </div>
          <button id="close-log-drawer" type="button" aria-label="Close log detail" className="p-1.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
          </button>
        </div>

        <div className="rounded-md bg-surface-container border border-outline-variant p-3.5 flex flex-col gap-2.5">
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Status</span><span id="ld-status" className="font-mono text-mono-sm text-on-success">200</span></div>
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Host</span><span id="ld-host" className="font-mono text-mono-sm text-on-surface">api.acme.io</span></div>
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Edge PoP</span><span id="ld-pop" className="font-mono text-mono-sm text-on-surface">BOM</span></div>
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Cache State</span><span id="ld-cache" className="font-label text-label-sm text-on-surface">HIT</span></div>
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Edge TTFB</span><span id="ld-ttfb" className="font-mono text-mono-sm text-on-surface">12ms</span></div>
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Client IP</span><span id="ld-ip" className="font-mono text-mono-sm text-on-surface">103.21.144.82</span></div>
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">TLS Protocol</span><span id="ld-tls" className="font-mono text-mono-sm text-on-surface">TLSv1.3 / ECDSA P-256</span></div>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-4 border-t border-outline-variant">
        <button id="ld-copy-ray" type="button" className="flex-1 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90">Copy Ray ID</button>
        <button id="ld-block-ip" type="button" className="px-4 py-2 rounded bg-surface-container border border-outline-variant font-label text-label-md text-on-warning hover:border-accent">Block IP</button>
      </div>
    </div>
  </div>

  
  <div id="global-search-modal" className="hidden fixed inset-0 z-50 flex items-start justify-center pt-20 bg-surface/80 p-4">
    <div className="w-full max-w-lg rounded-lg bg-surface-container border border-outline-variant overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-outline-variant">
        <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">search</span>
        <input id="global-search-input" type="text" placeholder="Search logs, Ray IDs, PoPs, domains..." className="w-full bg-transparent border-0 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded" />
        <kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant">ESC</kbd>
      </div>
      <div className="p-2 flex flex-col gap-1">
        <button type="button" className="search-jump w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between">
          <span className="font-mono text-mono-sm text-on-surface">status:502</span>
          <span className="font-label text-label-sm text-on-warning">Filter Origin 502 Errors</span>
        </button>
        <button type="button" className="search-jump w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between">
          <span className="font-mono text-mono-sm text-on-surface">pop:BOM</span>
          <span className="font-label text-label-sm text-on-surface-variant">Mumbai Edge Logs</span>
        </button>
      </div>
    </div>
  </div>

  
  <div id="toast" className="hidden fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-md bg-surface-container-high border border-accent/40 text-on-surface font-body text-body-sm flex items-center gap-2">
    <span className="material-symbols-outlined text-[16px] text-accent" aria-hidden="true">check_circle</span>
    <span id="toast-msg">Updated</span>
  </div>

  



    </>
  );
}
