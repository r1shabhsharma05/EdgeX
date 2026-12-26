import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { initOrigins } from './interactions';
import { getOrigins } from '../../services/api';
import { useUiStore } from '../../store/ui';

// Origins screen: supplied zip design exact, React stack me convert.
// Profile RS / Rishabh Sharma design me pehle se sahi hai.
export default function Origins() {
  const started = useRef(false);
  const setScreen = useUiStore((state) => state.setScreen);
  const { data } = useQuery({ queryKey: ['origins'], queryFn: getOrigins });
  useEffect(() => {
    document.title = 'EdgeX — Origins';
    document.body.className = 'bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary';
    setScreen('origins');
    if (!data || started.current) return;
    started.current = true;
    initOrigins();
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
          <a href="/origins/" aria-current="page" className="flex items-center gap-2.5 px-2.5 py-2 rounded bg-nav-active text-on-nav-active border border-accent/20">
            <span className="material-symbols-outlined text-[17px] text-accent" style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden="true">dns</span>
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
            <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface whitespace-nowrap">Origins</span>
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

          <button id="refresh-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Refresh origin health" className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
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
                  <div className="text-on-surface">origin-us-01 TTFB elevated (194ms)</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">6m ago · us-east-1</div>
                </div>
                <div className="p-2 rounded bg-surface-container border border-outline-variant">
                  <div className="text-on-surface">mTLS tunnel verified for ap-south-1</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">22m ago · 200 OK</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <button id="help-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Documentation" aria-expanded="false" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">help</span>
            </button>
            <div id="help-popover" className="hidden absolute right-0 top-full mt-2 w-64 rounded-md bg-surface-container-high border border-outline-variant p-3 z-40">
              <div className="font-title text-title-sm text-on-surface mb-2">Shortcuts & Docs</div>
              <div className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                <div className="flex justify-between"><span>Global Search</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">⌘K</kbd></div>
                <div className="flex justify-between"><span>Run Health Probe</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">P</kbd></div>
                <div className="flex justify-between"><span>Close Drawer</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">ESC</kbd></div>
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

        
        <section aria-label="Origins header" className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2.5">
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">Origins & Upstream Pools</h1>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success text-on-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>
                <span data-design-text-token="label-sm" className="font-label text-label-sm">4 / 4 pools active</span>
              </span>
            </div>
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant text-pretty">
              Configure upstream servers, health probes, failover weights, and Origin Shield routing.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button id="run-probe-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">monitor_heart</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Run Health Probe</span>
            </button>
            <button id="add-origin-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Add Origin</span>
            </button>
          </div>
        </section>

        
        <section aria-label="Origins summary metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          <article data-component-id="card-kpi" data-component-type="card" data-component-variant="kpi" className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Configured Origins</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">3 Healthy</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span data-design-text-token="display-lg" className="font-headline text-display-lg text-on-surface tabular-nums count-up" data-target="4" data-decimals="0" data-suffix="">4</span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-warning">1 elevated</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="flex-1 h-1.5 rounded-full bg-success-solid"></span>
              <span className="flex-1 h-1.5 rounded-full bg-success-solid"></span>
              <span className="flex-1 h-1.5 rounded-full bg-warning-solid"></span>
              <span className="flex-1 h-1.5 rounded-full bg-success-solid"></span>
            </div>
          </article>

          <article data-component-id="card-kpi" data-component-type="card" data-component-variant="kpi" className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Avg Origin TTFB</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">-6ms</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span data-design-text-token="display-lg" className="font-headline text-display-lg text-on-surface tabular-nums count-up" data-target="84" data-decimals="0" data-suffix="ms">84ms</span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">p95 · 194ms</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div className="h-full w-[72%] rounded-full bg-accent bar-fill-animate"></div>
            </div>
          </article>

          <article data-component-id="card-kpi" data-component-type="card" data-component-variant="kpi" className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Origin 5xx Rate</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">Within SLO</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span data-design-text-token="display-lg" className="font-headline text-display-lg text-on-surface tabular-nums count-up" data-target="0.05" data-decimals="2" data-suffix="%">0.05%</span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">99.95% ok</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div className="h-full w-[96%] rounded-full bg-success-solid bar-fill-animate"></div>
            </div>
          </article>

          <article data-component-id="card-kpi" data-component-type="card" data-component-variant="kpi" className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Keep-Alive Pool</span>
              <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant border border-outline-variant">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">TLS 1.3</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span data-design-text-token="display-lg" className="font-headline text-display-lg text-on-surface tabular-nums count-up" data-target="1420" data-decimals="0" data-suffix="" data-comma="1">1,420</span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">active conns</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div className="h-full w-[64%] rounded-full bg-accent-bright bar-fill-animate"></div>
            </div>
          </article>
        </section>

        
        <section aria-label="Upstream origins list" className="rounded-lg bg-surface-container border border-outline-variant flex flex-col overflow-hidden">
          <div className="p-gutter-md border-b border-outline-variant flex flex-wrap items-center justify-between gap-3">
            <div data-component-id="tabs-underline" data-component-type="tabs" data-component-variant="underline" role="tablist" aria-label="Filter origins by health" className="flex items-center gap-1 bg-surface-container-low p-1 rounded border border-outline-variant">
              <button type="button" role="tab" aria-selected="true" data-origin-tab="all" className="px-2.5 py-1 rounded-sm bg-nav-active text-on-nav-active border border-accent/20 transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">All (4)</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-origin-tab="healthy" className="px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">Healthy (3)</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-origin-tab="elevated" className="px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">Elevated (1)</span>
              </button>
            </div>

            <div className="flex items-center gap-2 flex-1 sm:flex-initial sm:min-w-[260px]">
              <label htmlFor="origin-search-input" className="sr-only">Filter origins</label>
              <div className="relative flex-1">
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">search</span>
                <input id="origin-search-input" type="text" placeholder="Filter by hostname or region..." className="w-full pl-8 pr-3 py-1.5 rounded bg-surface-container-low border border-outline-variant text-body-sm font-body text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary" />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th scope="col" className="py-2.5 px-4"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Origin Hostname</span></th>
                  <th scope="col" className="py-2.5 px-4"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Region / Pool</span></th>
                  <th scope="col" className="py-2.5 px-4"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Protocol</span></th>
                  <th scope="col" className="py-2.5 px-4 text-right"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Avg TTFB</span></th>
                  <th scope="col" className="py-2.5 px-4 text-right"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Error Rate</span></th>
                  <th scope="col" className="py-2.5 px-4 text-right"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Weight</span></th>
                  <th scope="col" className="py-2.5 px-4 text-right"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Health</span></th>
                </tr>
              </thead>
              <tbody id="origins-tbody" className="divide-y divide-outline-variant">
                <tr data-origin-id="origin-1" data-health="healthy" data-search="origin-ap-01.acme.io mumbai ap-south-1 primary" className="bg-nav-active/50 hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-success-solid shrink-0"></span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface">origin-ap-01.acme.io</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Mumbai · ap-south-1 · Primary</span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">HTTPS · TLS 1.3</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-success tabular-nums">48ms</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">0.00%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">45%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Healthy</span>
                    </span>
                  </td>
                </tr>

                <tr data-origin-id="origin-2" data-health="healthy" data-search="origin-eu-02.acme.io frankfurt eu-central-1 primary" className="hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-success-solid shrink-0"></span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface">origin-eu-02.acme.io</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Frankfurt · eu-central-1 · Primary</span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">HTTPS · TLS 1.3</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-success tabular-nums">62ms</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">0.01%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">35%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Healthy</span>
                    </span>
                  </td>
                </tr>

                <tr data-origin-id="origin-3" data-health="elevated" data-search="origin-us-01.acme.io virginia us-east-1 failover" className="hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-warning-solid shrink-0"></span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface">origin-us-01.acme.io</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Virginia · us-east-1 · Failover</span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">HTTPS · TLS 1.3</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-warning tabular-nums">194ms</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-warning tabular-nums">0.18%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">20%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-warning text-on-warning">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Elevated</span>
                    </span>
                  </td>
                </tr>

                <tr data-origin-id="origin-4" data-health="healthy" data-search="s3-media.acme.io global s3 bucket media" className="hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-success-solid shrink-0"></span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface">s3-media.acme.io</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Global S3 · Media Storage</span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">HTTPS · SigV4</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-success tabular-nums">34ms</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">0.00%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">Static</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Healthy</span>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        
        <section aria-label="Origin inspector and traffic weights" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          <article className="lg:col-span-7 h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <h2 id="origin-inspector-host" data-design-text-token="title-md" className="font-title text-title-md text-on-surface">origin-ap-01.acme.io</h2>
                  <span id="origin-inspector-region" data-design-text-token="mono-sm" className="font-mono text-mono-sm px-1.5 py-0.5 rounded-sm bg-nav-active text-accent border border-accent/20">ap-south-1</span>
                </div>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Active health checks, TLS verification, and failover policy.</p>
              </div>
              <span id="probe-status-badge" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">Last probe: 200 OK (48ms)</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex flex-col gap-1">
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Health Probe</span>
                <span id="origin-inspector-probe" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">GET /healthz · 15s</span>
              </div>
              <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex flex-col gap-1">
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Connect Timeout</span>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">3,000ms · 2 retries</span>
              </div>
              <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex flex-col gap-1">
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Origin Shield</span>
                <span id="origin-inspector-shield" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-success">Mumbai L2 Active</span>
              </div>
            </div>

            <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex flex-wrap items-center justify-between gap-2">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Mutual TLS (mTLS) client certificate verified for edge-to-origin tunnel.</span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">Expires: 2027-04-12</span>
            </div>
          </article>

          <article className="lg:col-span-5 h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Traffic Steering & Weights</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Latency-based geo-steering with automatic failover</p>
              </div>
              <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant border border-outline-variant">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">Geo-Aware</span>
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">origin-ap-01.acme.io</span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">45%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full w-[45%] rounded-full bg-success-solid bar-fill-animate"></div>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">origin-eu-02.acme.io</span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">35%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full w-[35%] rounded-full bg-accent bar-fill-animate"></div>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">origin-us-01.acme.io</span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-warning tabular-nums">20%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full w-[20%] rounded-full bg-warning-solid bar-fill-animate"></div>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-outline-variant flex items-center justify-between">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Auto-failover threshold</span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">3 consecutive failures</span>
            </div>
          </article>
        </section>

      </main>
    </div>
  </div>

  
  <div id="origin-drawer" role="dialog" aria-modal="true" aria-labelledby="origin-drawer-title" className="hidden fixed inset-0 z-50 flex justify-end bg-surface/80">
    <div id="origin-drawer-backdrop" className="flex-1"></div>
    <div className="w-full max-w-lg min-h-[1024px] bg-surface-container-low border-l border-outline-variant flex flex-col justify-between overflow-y-auto" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div className="p-gutter-lg flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-outline-variant">
          <div className="flex flex-col gap-1">
            <h2 id="origin-drawer-title" data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">Add Upstream Origin</h2>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Register an origin server or S3 bucket for edge routing.</p>
          </div>
          <button id="origin-drawer-close" type="button" aria-label="Close add origin drawer" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
          </button>
        </div>

        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="origin-host-input" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Origin Hostname</label>
            <input id="origin-host-input" type="text" placeholder="origin-sg-01.acme.io" className="w-full px-3 py-2 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="origin-region-select" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Region</label>
              <select id="origin-region-select" className="w-full px-3 py-2 rounded bg-surface-container border border-outline-variant font-body text-body-md text-on-surface focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary">
                <option>ap-south-1 (Mumbai)</option>
                <option>eu-central-1 (Frankfurt)</option>
                <option>us-east-1 (Virginia)</option>
                <option>ap-southeast-1 (Singapore)</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="origin-weight-input" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Traffic Weight (%)</label>
              <input id="origin-weight-input" type="number" defaultValue="25" className="w-full px-3 py-2 rounded bg-surface-container border border-outline-variant font-mono text-mono-md text-on-surface focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="origin-health-path" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Health Probe Path</label>
            <input id="origin-health-path" type="text" defaultValue="/healthz" className="w-full px-3 py-2 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary" />
          </div>
        </form>
      </div>

      <div className="p-gutter-lg border-t border-outline-variant bg-surface-container flex items-center justify-end gap-2">
        <button id="origin-drawer-cancel" type="button" className="px-3.5 py-2 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest transition-colors duration-state-change">
          <span data-design-text-token="label-md" className="font-label text-label-md">Cancel</span>
        </button>
        <button id="origin-drawer-save" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">check</span>
          <span data-design-text-token="label-md" className="font-label text-label-md">Save Origin</span>
        </button>
      </div>
    </div>
  </div>

  

  
  <div id="cmdk-modal" className="hidden fixed inset-0 z-50 flex items-start justify-center pt-20 px-4" role="dialog" aria-modal="true" aria-label="Global Search">
    <div id="cmdk-backdrop" className="fixed inset-0 bg-surface/80 backdrop-blur-sm"></div>
    <div className="relative w-full max-w-xl rounded-lg bg-surface-container-high border border-outline-variant overflow-hidden">
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-outline-variant">
        <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">search</span>
        <input id="cmdk-input" type="text" placeholder="Search domains, nodes, cache rules, origins, actions..." className="flex-1 bg-transparent text-on-surface placeholder-on-surface-variant font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1" />
        <button id="cmdk-close" type="button" className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface">ESC</button>
      </div>
      <div id="cmdk-results" className="p-2 max-h-80 overflow-y-auto flex flex-col gap-1"></div>
    </div>
  </div>

  
  <div id="deploy-modal" className="hidden fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-label="Deploy Edge Configuration">
    <div id="deploy-backdrop" className="fixed inset-0 bg-surface/80 backdrop-blur-sm"></div>
    <div className="relative w-full max-w-md rounded-lg bg-surface-container-high border border-outline-variant p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-title text-title-md text-on-surface">Deploy Edge Configuration</h3>
        <span className="font-mono text-mono-sm px-2 py-0.5 rounded bg-success text-on-success">142 PoPs Ready</span>
      </div>
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Configuration Bundle</span>
          <select id="deploy-config" className="px-3 py-2 rounded bg-surface-container border border-outline-variant text-on-surface font-body text-body-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <option value="Origin Pool Routing">Origin Pool Routing</option>
            <option value="Edge Worker v2.4.2">Edge Worker v2.4.2 (Production)</option>
            <option value="mTLS Origin Tunnel">mTLS Origin Tunnel</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Target Region</span>
          <select id="deploy-target" className="px-3 py-2 rounded bg-surface-container border border-outline-variant text-on-surface font-body text-body-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <option value="All Edge PoPs (142)">All Edge PoPs (142)</option>
            <option value="APAC (Mumbai, Singapore, Tokyo)">APAC (Mumbai, Singapore, Tokyo)</option>
            <option value="Europe (Frankfurt, London)">Europe (Frankfurt, London)</option>
            <option value="US East (Virginia)">US East (Virginia)</option>
          </select>
        </label>
      </div>
      <div className="flex items-center justify-end gap-2 pt-2 border-t border-outline-variant">
        <button id="deploy-cancel" type="button" className="px-3 py-1.5 rounded bg-surface-container border border-outline-variant font-label text-label-md text-on-surface-variant hover:text-on-surface">Cancel</button>
        <button id="deploy-confirm" type="button" className="px-3.5 py-1.5 rounded bg-primary text-on-primary border border-accent/40 font-label text-label-md hover:bg-primary/90">Deploy Now</button>
      </div>
    </div>
  </div>

  
  <div id="edgex-toast" className="hidden fixed bottom-5 right-5 z-50 px-3.5 py-2 rounded-lg bg-surface-container-highest border border-accent/40 flex items-center gap-2 pointer-events-none">
    <span className="w-2 h-2 rounded-full bg-success-solid"></span>
    <span id="edgex-toast-msg" className="font-body text-body-sm text-on-surface"></span>
  </div>



    </>
  );
}
