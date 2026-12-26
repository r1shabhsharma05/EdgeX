import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { initAnalytics } from './interactions';
import { getAnalytics } from '../../services/api';
import { useUiStore } from '../../store/ui';

// Analytics screen: supplied zip design exact, React stack me convert.
// Profile RS / Rishabh Sharma design me pehle se sahi hai.
export default function Analytics() {
  const started = useRef(false);
  const setScreen = useUiStore((state) => state.setScreen);
  const { data } = useQuery({ queryKey: ['analytics'], queryFn: getAnalytics });
  useEffect(() => {
    document.title = 'EdgeX — Analytics';
    document.body.className = 'bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary';
    setScreen('analytics');
    if (!data || started.current) return;
    started.current = true;
    initAnalytics();
  }, [data, setScreen]);
  return (
    <>

  <div className="min-h-[1024px] w-full flex bg-surface" data-stitch-vh="min-h-[1024px]===min-h-screen">

    
    <aside className="w-[228px] shrink-0 min-h-[1024px] bg-surface-container-low border-r border-outline-variant flex flex-col justify-between" data-stitch-vh="min-h-[1024px]===min-h-screen">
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
              <span id="env-dot" className="w-2 h-2 rounded-full bg-success-solid"></span>
              <span id="env-dropdown-label" className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">keyboard_arrow_down</span>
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
          <a href="/analytics/" aria-current="page" className="flex items-center gap-2.5 px-2.5 py-2 rounded bg-nav-active text-on-nav-active border border-accent/20">
            <span className="material-symbols-outlined text-[17px] text-accent" style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden="true">bar_chart</span>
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
            <div className="h-full w-[68%] rounded-full bg-accent bar-fill-animate bar-fill-animate"></div>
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
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant truncate">arav@acme.io</p>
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
      
      <header className="h-14 px-gutter-lg bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Analytics</span>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
            <span className="relative"><button id="zone-dropdown-btn" type="button" aria-expanded="false" className="inline-flex items-center gap-1 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
              <span id="zone-dropdown-label" data-design-text-token="title-sm" className="font-title text-title-sm">All Zones</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">keyboard_arrow_down</span>
            </button><span id="zone-dropdown-menu" hidden className="absolute left-0 top-full mt-2 w-48 rounded-md bg-surface-container-high border border-outline-variant py-1 z-40 block">
              <button type="button" data-zone="All Zones" className="zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active">All Zones</button>
              <button type="button" data-zone="acme-platform" className="zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">acme-platform</button>
              <button type="button" data-zone="api.acme.io" className="zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">api.acme.io</button>
              <button type="button" data-zone="cdn.acme.io" className="zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">cdn.acme.io</button>
            </span></span>
          </div>

          <span className="relative"><button id="env-dropdown-btn" type="button" aria-expanded="false" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="w-2 h-2 rounded-full bg-success-solid"></span>
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Production</span>
            <span className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">keyboard_arrow_down</span>
          </button><span id="env-dropdown-menu" hidden className="absolute left-0 top-full mt-2 w-40 rounded-md bg-surface-container-high border border-outline-variant py-1 z-40 block">
              <button type="button" data-env="Production" data-dot="bg-success-solid" className="env-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active">Production</button>
              <button type="button" data-env="Staging" data-dot="bg-warning-solid" className="env-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Staging</button>
              <button type="button" data-env="Development" data-dot="bg-outline" className="env-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Development</button>
            </span></span>
        </div>

        <div className="flex-1 max-w-md">
          <button id="global-search-trigger" type="button" className="w-full flex items-center justify-between px-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface transition-colors duration-state-change">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">search</span>
              <span data-design-text-token="body-sm" className="font-body text-body-sm">Search domains, nodes, rules...</span>
            </span>
            <kbd data-design-text-token="mono-sm" className="font-mono text-mono-sm px-1.5 py-0.5 rounded-sm bg-surface-container-high border border-outline-variant text-on-surface-variant">⌘K</kbd>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="relative"><button id="global-time-btn" aria-expanded="false" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">schedule</span>
            <span data-design-text-token="label-md" className="font-label text-label-md">Last 24 hours</span>
            <span id="global-time-label" className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">keyboard_arrow_down</span>
          </button><span id="global-time-menu" hidden className="absolute right-0 top-full mt-2 w-44 rounded-md bg-surface-container-high border border-outline-variant py-1 z-40 block">
              <button type="button" data-time="Last 1 hour" className="time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Last 1 hour</button>
              <button type="button" data-time="Last 6 hours" className="time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Last 6 hours</button>
              <button type="button" data-time="Last 24 hours" className="time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active">Last 24 hours</button>
              <button type="button" data-time="Last 7 days" className="time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Last 7 days</button>
            </span></span>

          <button id="replay-animations-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Refresh telemetry" title="Refresh & replay animations" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">refresh</span>
          </button>

          <button id="notifications-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Notifications" className="relative inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-accent"></span>
          </button>

          <button id="help-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Documentation" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">help</span>
          </button>

          <button id="deploy-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">add</span>
            <span data-design-text-token="label-md" className="font-label text-label-md">Deploy</span>
          </button>

          <button id="profile-btn" type="button" aria-label="User profile" className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center ml-1 hover:border-accent/50 transition-colors duration-state-change">
            <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface">RS</span>
          </button>
        </div>
      </header>

      
      <main className="p-gutter-lg flex flex-col gap-gutter-md">

        
        <section aria-label="Analytics summary metrics" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">

          
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2">
            <header className="flex items-center justify-between gap-2">
              <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">Total Requests</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">+12.4%</span>
              </span>
            </header>
            <div className="flex items-end justify-between gap-2">
              <div>
                <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="1.24" data-decimals="2" data-suffix="M">0.00M</p>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant mt-1">18.4k req/s peak</p>
              </div>
              <svg width="108" height="38" viewBox="0 0 108 38" className="overflow-visible shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="an-req-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E87A3E" stopOpacity="0.35"></stop>
                    <stop offset="100%" stopColor="#E87A3E" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                <path className="chart-area-fade" d="M2 32 L18 28 L34 30 L50 22 L66 18 L82 12 L96 15 L106 6 L106 36 L2 36 Z" fill="url(#an-req-grad)"></path>
                <path className="chart-line-draw" d="M2 32 L18 28 L34 30 L50 22 L66 18 L82 12 L96 15 L106 6" fill="none" stroke="#E87A3E" strokeWidth="1.8" strokeLinecap="round"></path>
              </svg>
            </div>
          </article>

          
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2">
            <header className="flex items-center justify-between gap-2">
              <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">Bandwidth Served</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">+9.8%</span>
              </span>
            </header>
            <div className="flex items-end justify-between gap-2">
              <div>
                <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="312.4" data-decimals="1" data-suffix=" GB">0.0 GB</p>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant mt-1">294.2 GB edge offloaded</p>
              </div>
              <svg width="108" height="38" viewBox="0 0 108 38" className="overflow-visible shrink-0" aria-hidden="true">
                <path className="chart-line-draw" d="M2 30 L20 26 L38 24 L56 27 L74 16 L90 12 L106 9" fill="none" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round"></path>
              </svg>
            </div>
          </article>

          
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2">
            <header className="flex items-center justify-between gap-2">
              <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">Cache Efficiency</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">+2.1%</span>
              </span>
            </header>
            <div className="flex flex-col gap-2">
              <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="94.2" data-decimals="1" data-suffix="%">0.0%</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full w-[94%] rounded-full bg-accent bar-fill-animate bar-fill-animate"></div>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">1.17M hits</span>
              </div>
            </div>
          </article>

          
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-2">
            <header className="flex items-center justify-between gap-2">
              <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">Error Rate (5xx)</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">-0.06%</span>
              </span>
            </header>
            <div className="flex items-end justify-between gap-2">
              <div>
                <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="0.14" data-decimals="2" data-suffix="%">0.00%</p>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant mt-1">1,736 origin errors</p>
              </div>
              <svg width="108" height="38" viewBox="0 0 108 38" className="overflow-visible shrink-0" aria-hidden="true">
                <path className="chart-line-draw" d="M2 14 L18 16 L36 15 L54 22 L72 25 L90 28 L106 30" fill="none" stroke="#FB923C" strokeWidth="1.8" strokeLinecap="round"></path>
              </svg>
            </div>
          </article>
        </section>

        
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

          
          <article className="lg:col-span-8 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-4">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Real-Time Traffic & Cache Stream</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Edge requests vs cache hits and origin fetches across 142 PoPs</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-accent"></span>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface">Total Requests</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-success-solid"></span>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Cache Hits</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-on-surface-variant"></span>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Origin Fetches</span>
                  </span>
                </div>

                <div data-component-id="tabs-horizontal" data-component-type="tabs" data-component-variant="horizontal">
                  <div role="tablist" aria-label="Timeframe" className="inline-flex items-center p-0.5 rounded bg-surface-container-low border border-outline-variant gap-0.5">
                    <button role="tab" aria-selected="false" data-range="1h" className="range-tab-btn px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">1h</span>
                    </button>
                    <button role="tab" aria-selected="true" data-range="24h" className="range-tab-btn px-2.5 py-1 rounded-sm bg-nav-active text-on-surface border border-accent/50 transition-colors duration-state-change">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">24h</span>
                    </button>
                    <button role="tab" aria-selected="false" data-range="7d" className="range-tab-btn px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">7d</span>
                    </button>
                  </div>
                </div>
              </div>
            </header>

            <div className="relative flex-1 min-h-[260px]">
              <div className="absolute left-[56%] top-2 -translate-x-1/2 px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant flex items-center gap-3 z-10 pointer-events-none">
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">14:20 UTC</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">86.2K/m</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-success-solid"></span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-success tabular-nums">81.2K HIT</span>
                </span>
              </div>

              <svg viewBox="0 0 740 230" className="w-full h-full overflow-visible" aria-label="Multi-series real-time traffic chart">
                <defs>
                  <linearGradient id="stream-orange-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E87A3E" stopOpacity="0.34"></stop>
                    <stop offset="100%" stopColor="#E87A3E" stopOpacity="0"></stop>
                  </linearGradient>
                  <linearGradient id="stream-green-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22C55E" stopOpacity="0.18"></stop>
                    <stop offset="100%" stopColor="#22C55E" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>

                
                <line x1="44" y1="24" x2="728" y2="24" stroke="#1F242E" strokeWidth="1"></line>
                <line x1="44" y1="74" x2="728" y2="74" stroke="#1F242E" strokeWidth="1"></line>
                <line x1="44" y1="124" x2="728" y2="124" stroke="#1F242E" strokeWidth="1"></line>
                <line x1="44" y1="174" x2="728" y2="174" stroke="#1F242E" strokeWidth="1"></line>
                <line x1="44" y1="204" x2="728" y2="204" stroke="#1F242E" strokeWidth="1"></line>

                
                <text x="36" y="28" text-anchor="end" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">100K</text>
                <text x="36" y="78" text-anchor="end" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">75K</text>
                <text x="36" y="128" text-anchor="end" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">50K</text>
                <text x="36" y="178" text-anchor="end" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">25K</text>
                <text x="36" y="208" text-anchor="end" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">0</text>

                
                <path className="chart-line-draw" d="M44 192 L110 190 L180 189 L250 186 L320 182 L390 176 L440 180 L510 186 L580 188 L650 187 L728 189" fill="none" stroke="#9CA3AF" strokeWidth="1.4" stroke-dasharray="4 4"></path>

                
                <path className="chart-area-fade" d="M44 166 L110 158 L180 152 L250 132 L320 98 L390 74 L440 82 L510 118 L580 138 L650 132 L728 138 L728 204 L44 204 Z" fill="url(#stream-green-fill)"></path>
                <path className="chart-line-draw" d="M44 166 L110 158 L180 152 L250 132 L320 98 L390 74 L440 82 L510 118 L580 138 L650 132 L728 138" fill="none" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round"></path>

                
                <path className="chart-area-fade" d="M44 156 L110 148 L180 140 L250 116 L320 76 L390 48 L440 58 L510 98 L580 124 L650 116 L728 122 L728 204 L44 204 Z" fill="url(#stream-orange-fill)"></path>
                <path className="chart-line-draw" d="M44 156 L110 148 L180 140 L250 116 L320 76 L390 48 L440 58 L510 98 L580 124 L650 116 L728 122" fill="none" stroke="#E87A3E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path>

                
                <line x1="390" y1="24" x2="390" y2="204" stroke="#E87A3E" strokeWidth="1" stroke-dasharray="3 3" stroke-opacity="0.75"></line>
                <circle cx="390" cy="48" r="4.5" fill="#E87A3E" stroke="#13161C" strokeWidth="2"></circle>
                <circle cx="390" cy="74" r="4" fill="#22C55E" stroke="#13161C" strokeWidth="2"></circle>

                
                <text x="44" y="224" text-anchor="start" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">00:00</text>
                <text x="215" y="224" text-anchor="middle" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">06:00</text>
                <text x="386" y="224" text-anchor="middle" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">12:00</text>
                <text x="557" y="224" text-anchor="middle" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">18:00</text>
                <text x="728" y="224" text-anchor="end" fill="#9CA3AF" font-size="11" font-family="JetBrains Mono, monospace">Now</text>
              </svg>
            </div>
          </article>

          
          <article className="lg:col-span-4 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-4">
            <header className="flex items-center justify-between">
              <div>
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Latency Percentiles</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Global TTFB distribution</p>
              </div>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">Target &lt; 50ms</span>
              </span>
            </header>

            
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">P50 Median</span>
                  <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-success tabular-nums count-up" data-target="14" data-decimals="0" data-suffix="ms">0ms</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full w-[24%] rounded-full bg-success-solid bar-fill-animate bar-fill-animate"></div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">P95 Edge</span>
                  <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums count-up" data-target="38" data-decimals="0" data-suffix="ms">0ms</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full w-[52%] rounded-full bg-accent bar-fill-animate bar-fill-animate"></div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">P99 Tail</span>
                  <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-warning tabular-nums count-up" data-target="74" data-decimals="0" data-suffix="ms">0ms</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full w-[78%] rounded-full bg-warning-solid bar-fill-animate bar-fill-animate"></div>
                </div>
              </div>
            </div>

            
            <div className="pt-3 border-t border-outline-variant flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Response Bucket Histogram</span>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">0–120ms</span>
              </div>
              <div className="h-20 flex items-end gap-1.5 pt-2">
                <div className="flex-1 h-[38%] rounded-t-sm bg-success-solid/80 bar-rise-animate"></div>
                <div className="flex-1 h-[74%] rounded-t-sm bg-success-solid bar-rise-animate"></div>
                <div className="flex-1 h-[96%] rounded-t-sm bg-success-solid bar-rise-animate"></div>
                <div className="flex-1 h-[82%] rounded-t-sm bg-accent bar-rise-animate"></div>
                <div className="flex-1 h-[54%] rounded-t-sm bg-accent bar-rise-animate"></div>
                <div className="flex-1 h-[32%] rounded-t-sm bg-accent/80 bar-rise-animate"></div>
                <div className="flex-1 h-[20%] rounded-t-sm bg-warning-solid/80 bar-rise-animate"></div>
                <div className="flex-1 h-[12%] rounded-t-sm bg-warning-solid/60 bar-rise-animate"></div>
              </div>
            </div>
          </article>
        </section>

        
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

          
          <article className="lg:col-span-5 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-4">
            <header className="flex items-center justify-between">
              <div>
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">HTTP Status Distribution</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Last 24 hours across all zones</p>
              </div>
            </header>

            <div className="flex items-center gap-6">
              
              <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#232834" strokeWidth="11"></circle>
                  <circle id="status-donut-2xx" cx="50" cy="50" r="38" fill="none" stroke="#22C55E" strokeWidth="11" strokeLinecap="round" stroke-dasharray="238.76" stroke-dashoffset="238.76" className="donut-segment-animate"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span data-design-text-token="title-md" className="font-title text-title-md text-on-surface tabular-nums count-up" data-target="98.4" data-decimals="1" data-suffix="%">0.0%</span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">2xx OK</span>
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success-solid"></span>
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">2xx Success</span>
                  </span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">1.22M · 98.4%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent"></span>
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">3xx Redirect</span>
                  </span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">13.6K · 1.1%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-on-surface-variant"></span>
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">4xx Client</span>
                  </span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">4.4K · 0.36%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-warning-solid"></span>
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-warning">5xx Origin</span>
                  </span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-warning tabular-nums">1.7K · 0.14%</span>
                </div>
              </div>
            </div>
          </article>

          
          <article className="lg:col-span-7 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-3">
            <header className="flex items-center justify-between">
              <div>
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Top Edge Endpoints</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Highest traffic routes by volume and cache hit ratio</p>
              </div>
            </header>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant">
                    <th className="py-2 pr-3"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Endpoint</span></th>
                    <th className="py-2 px-3 text-right"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Requests</span></th>
                    <th className="py-2 px-3 text-right"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Cache HIT</span></th>
                    <th className="py-2 pl-3 text-right"><span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">P95</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr>
                    <td className="py-2.5 pr-3"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">/cdn/assets/app.js</span></td>
                    <td className="py-2.5 px-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums count-up" data-target="418" data-decimals="0" data-suffix="K">0K</span></td>
                    <td className="py-2.5 px-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-success tabular-nums">99.2%</span></td>
                    <td className="py-2.5 pl-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">11ms</span></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">/api/v2/telemetry</span></td>
                    <td className="py-2.5 px-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums count-up" data-target="312" data-decimals="0" data-suffix="K">0K</span></td>
                    <td className="py-2.5 px-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">86.4%</span></td>
                    <td className="py-2.5 pl-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">34ms</span></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">/media/edge-hero.webp</span></td>
                    <td className="py-2.5 px-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums count-up" data-target="264" data-decimals="0" data-suffix="K">0K</span></td>
                    <td className="py-2.5 px-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-success tabular-nums">98.7%</span></td>
                    <td className="py-2.5 pl-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">16ms</span></td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">/graphql</span></td>
                    <td className="py-2.5 px-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums count-up" data-target="158" data-decimals="0" data-suffix="K">0K</span></td>
                    <td className="py-2.5 px-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-warning tabular-nums">71.5%</span></td>
                    <td className="py-2.5 pl-3 text-right"><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-warning tabular-nums">68ms</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
        </section>
      </main>
    </div>
  </div>

  

  
  <div id="cmdk-modal" hidden role="dialog" aria-modal="true" aria-label="Global search" className="fixed inset-0 z-50 bg-surface/80 flex items-start justify-center pt-20 px-4">
    <div className="w-full max-w-lg rounded-lg bg-surface-container border border-outline-variant overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-outline-variant">
        <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">search</span>
        <input id="cmdk-input" type="text" placeholder="Search domains, nodes, rules, endpoints..." className="w-full bg-transparent text-on-surface font-body text-body-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1" />
        <button id="cmdk-close" type="button" aria-label="Close search" className="text-on-surface-variant hover:text-on-surface"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span></button>
      </div>
      <div className="p-2 flex flex-col gap-1 max-h-72 overflow-y-auto">
        <button type="button" className="cmdk-item w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between transition-colors duration-state-change" data-label="/cdn/assets/app.js">
          <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[16px] text-accent" aria-hidden="true">bar_chart</span><span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">/cdn/assets/app.js</span></span>
          <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">99.2% HIT</span>
        </button>
        <button type="button" className="cmdk-item w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between transition-colors duration-state-change" data-label="Virginia · us-east-1">
          <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[16px] text-warning-solid" aria-hidden="true">dns</span><span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">Virginia · us-east-1</span></span>
          <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-warning">High load</span>
        </button>
        <button type="button" className="cmdk-item w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between transition-colors duration-state-change" data-label="Cache Rules">
          <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">bolt</span><span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">Cache Rules · 14 active</span></span>
          <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Route</span>
        </button>
      </div>
    </div>
  </div>

  
  <div id="deploy-modal" hidden role="dialog" aria-modal="true" aria-label="Deploy edge configuration" className="fixed inset-0 z-50 bg-surface/80 flex items-center justify-center px-4">
    <div className="w-full max-w-md rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Deploy Edge Configuration</h2>
        <button id="deploy-close" type="button" aria-label="Close deploy modal" className="text-on-surface-variant hover:text-on-surface"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span></button>
      </div>
      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Push active cache rules, origin pools, and routing telemetry across 142 global PoPs.</p>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="deploy-env-select" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Target Environment</label>
        <select id="deploy-env-select" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant text-on-surface font-body text-body-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <option value="Production">Production (142 PoPs)</option>
          <option value="Staging">Staging (12 PoPs)</option>
        </select>
      </div>
      <div className="flex items-center justify-end gap-2 pt-2">
        <button id="deploy-cancel" type="button" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change"><span data-design-text-token="label-md" className="font-label text-label-md">Cancel</span></button>
        <button id="deploy-confirm" type="button" className="px-3 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change"><span data-design-text-token="label-md" className="font-label text-label-md">Deploy Now</span></button>
      </div>
    </div>
  </div>

  
  <div id="edgex-toast" hidden role="status" className="fixed bottom-5 right-5 z-50 px-3.5 py-2 rounded-lg bg-surface-container-high border border-outline-variant flex items-center gap-2">
    <span className="w-2 h-2 rounded-full bg-success-solid"></span>
    <span id="edgex-toast-msg" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Action completed</span>
  </div>



    </>
  );
}
