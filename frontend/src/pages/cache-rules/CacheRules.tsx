import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { initCacheRules } from './interactions';
import { getCacheRules } from '../../services/api';
import { useUiStore } from '../../store/ui';

// Cache Rules screen: supplied zip design exact, React stack me convert.
// Profile RS / Rishabh Sharma design me pehle se sahi hai.
export default function CacheRules() {
  const started = useRef(false);
  const setScreen = useUiStore((state) => state.setScreen);
  const { data } = useQuery({ queryKey: ['cache-rules'], queryFn: getCacheRules });
  useEffect(() => {
    document.title = 'EdgeX — Cache Rules';
    document.body.className = 'bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary';
    setScreen('cache-rules');
    if (!data || started.current) return;
    started.current = true;
    initCacheRules();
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
          <a href="/cache-rules/" aria-current="page" className="flex items-center gap-2.5 px-2.5 py-2 rounded bg-nav-active text-on-nav-active border border-accent/20">
            <span className="material-symbols-outlined text-[17px] text-accent" style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden="true">bolt</span>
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
            <div className="h-full w-[68%] bar-fill-animate rounded-full bg-accent"></div>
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
          <a href="/settings/" aria-label="Open profile and account settings" className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center shrink-0">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">RS</span>
            </div>
            <div className="min-w-0">
              <p data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">Rishabh Sharma</p>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant truncate">rishabh@acme.io</p>
            </div>
          </a>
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
            <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface whitespace-nowrap">Cache Rules</span>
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

          <button id="refresh-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Refresh cache rules" className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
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
                  <div className="text-on-surface">Cache rule #1 synced to 142 PoPs</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">4m ago · Production</div>
                </div>
                <div className="p-2 rounded bg-surface-container border border-outline-variant">
                  <div className="text-on-surface">Purge completed for /static/*</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">18m ago · 118ms</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <button id="help-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Documentation" aria-expanded="false" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">help</span>
            </button>
            <div id="help-popover" className="hidden absolute right-0 top-full mt-2 w-64 rounded-md bg-surface-container-high border border-outline-variant p-3 z-40">
              <div className="font-title text-title-sm text-on-surface mb-2">Shortcuts &amp; Docs</div>
              <div className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                <div className="flex justify-between"><span>Global Search</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">⌘K</kbd></div>
                <div className="flex justify-between"><span>New Cache Rule</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">N</kbd></div>
                <div className="flex justify-between"><span>Refresh Rules</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">R</kbd></div>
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

        
        <section aria-label="Cache rules header" className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2.5">
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">Edge Cache Rules</h1>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success text-on-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>
                <span data-design-text-token="label-sm" className="font-label text-label-sm">Synced · 142 PoPs</span>
              </span>
            </div>
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant text-pretty">
              Rules evaluate top-to-bottom by priority. Configure edge TTLs, cache keys, and stale-while-revalidate directives.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button id="scroll-purge-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">cleaning_services</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Purge Cache</span>
            </button>
            <button id="new-rule-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Create Rule</span>
            </button>
          </div>
        </section>

        
        <section aria-label="Cache rules summary metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          
          <article data-component-id="card-kpi" data-component-type="card" data-component-variant="kpi" className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Active Rules</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">6 / 7 enabled</span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span data-design-text-token="display-lg" className="font-headline text-display-lg text-on-surface tabular-nums"><span className="count-up" data-target="7">7</span></span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">1 paused</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div className="h-full w-[86%] bar-fill-animate rounded-full bg-success-solid"></div>
            </div>
          </article>

          
          <article data-component-id="card-kpi" data-component-type="card" data-component-variant="kpi" className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Rule Hit Ratio</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">+2.1%</span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span data-design-text-token="display-lg" className="font-headline text-display-lg text-on-surface tabular-nums"><span className="count-up" data-target="94.2" data-decimals="1" data-suffix="%">94.2%</span></span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">1.17M hits</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div className="h-full w-[94%] bar-fill-animate rounded-full bg-accent"></div>
            </div>
          </article>

          
          <article data-component-id="card-kpi" data-component-type="card" data-component-variant="kpi" className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Origin Offload</span>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">412 GB saved</span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span data-design-text-token="display-lg" className="font-headline text-display-lg text-on-surface tabular-nums"><span className="count-up" data-target="91.8" data-decimals="1" data-suffix="%">91.8%</span></span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">72K misses</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div className="h-full w-[92%] bar-fill-animate rounded-full bg-accent-bright"></div>
            </div>
          </article>

          
          <article data-component-id="card-kpi" data-component-type="card" data-component-variant="kpi" className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Median Edge TTL</span>
              <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant border border-outline-variant">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">SWR Active</span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span data-design-text-token="display-lg" className="font-headline text-display-lg text-on-surface tabular-nums">4h 15m</span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">2 bypass rules</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="flex-1 h-1.5 rounded-full bg-success-solid"></span>
              <span className="flex-1 h-1.5 rounded-full bg-accent"></span>
              <span className="flex-1 h-1.5 rounded-full bg-surface-container-highest"></span>
            </div>
          </article>
        </section>

        
        <section aria-label="Cache URL Simulator" className="rounded-lg bg-surface-container border border-outline-variant px-gutter-md py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[17px] text-accent" aria-hidden="true">science</span>
            <div>
              <span className="font-title text-title-sm text-on-surface">Cache URL Simulator</span>
              <span className="font-body text-body-sm text-on-surface-variant ml-2 hidden sm:inline">Test which priority rule &amp; Edge TTL applies</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 flex-1 justify-end">
            <input id="sim-cache-url" type="text" defaultValue="/static/app.bundle.js" aria-label="Test URL path" placeholder="/api/v2/users" className="px-3 py-1.5 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface w-56 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
            <button id="sim-cache-run" type="button" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant font-label text-label-md text-on-surface hover:border-accent">Simulate</button>
            <span id="sim-cache-result" className="px-2.5 py-1 rounded bg-success text-on-success font-mono text-mono-sm">HIT · #1 Static Assets (30d TTL)</span>
          </div>
        </section>

        
        <section aria-label="Cache rules priority list" className="rounded-lg bg-surface-container border border-outline-variant flex flex-col overflow-hidden">
          
          <div className="p-gutter-md border-b border-outline-variant flex flex-wrap items-center justify-between gap-3">
            <div data-component-id="tabs-underline" data-component-type="tabs" data-component-variant="underline" role="tablist" aria-label="Filter rules by status" className="flex items-center gap-1 bg-surface-container-low p-1 rounded border border-outline-variant">
              <button type="button" role="tab" aria-selected="true" data-filter-tab="all" className="px-2.5 py-1 rounded-sm bg-nav-active text-on-nav-active border border-accent/20 transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">All (7)</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-filter-tab="active" className="px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">Active (6)</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-filter-tab="paused" className="px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">Paused (1)</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-filter-tab="bypass" className="px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">Bypass (2)</span>
              </button>
            </div>

            <div className="flex items-center gap-2 flex-1 sm:flex-initial sm:min-w-[280px]">
              <label htmlFor="rule-search-input" className="sr-only">Filter cache rules</label>
              <div className="relative flex-1">
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">search</span>
                <input id="rule-search-input" type="text" placeholder="Filter by rule name or path..." className="w-full pl-8 pr-3 py-1.5 rounded bg-surface-container-low border border-outline-variant text-body-sm font-body text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary" />
              </div>
            </div>
          </div>

          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th scope="col" className="py-2.5 px-4">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Priority</span>
                  </th>
                  <th scope="col" className="py-2.5 px-4">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Rule &amp; Match Pattern</span>
                  </th>
                  <th scope="col" className="py-2.5 px-4">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Cache Mode</span>
                  </th>
                  <th scope="col" className="py-2.5 px-4">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Edge / Browser TTL</span>
                  </th>
                  <th scope="col" className="py-2.5 px-4 text-right">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Hit Rate</span>
                  </th>
                  <th scope="col" className="py-2.5 px-4 text-right">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">24h Reqs</span>
                  </th>
                  <th scope="col" className="py-2.5 px-4 text-right">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Status</span>
                  </th>
                </tr>
              </thead>
              <tbody id="cache-rules-tbody" className="divide-y divide-outline-variant">
                
                <tr data-rule-id="rule-1" data-status="active" data-mode="cache" data-search="static assets immutable /static/* *.js *.css *.woff2" className="bg-nav-active/50 hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">drag_indicator</span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-accent tabular-nums">#1</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Static Assets Immutable</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">/static/* · *.js, *.css, *.woff2</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Cache Everything</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">30d</span>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">1y browser</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-success tabular-nums">99.4%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">542K</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button type="button" role="switch" aria-checked="true" aria-label="Toggle Static Assets Immutable" data-toggle-rule="rule-1" className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-success-solid transition-colors duration-state-change">
                      <span className="inline-block h-3.5 w-3.5 translate-x-4 rounded-full bg-on-primary transition-transform duration-state-change"></span>
                    </button>
                  </td>
                </tr>

                
                <tr data-rule-id="rule-2" data-status="active" data-mode="cache" data-search="media webp cdn /media/images/* *.webp *.avif" className="hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">drag_indicator</span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">#2</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Media &amp; WebP CDN</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">/media/images/* · *.webp, *.avif</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Cache Everything</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">7d</span>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">24h browser</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-success tabular-nums">97.8%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">318K</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button type="button" role="switch" aria-checked="true" aria-label="Toggle Media and WebP CDN" data-toggle-rule="rule-2" className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-success-solid transition-colors duration-state-change">
                      <span className="inline-block h-3.5 w-3.5 translate-x-4 rounded-full bg-on-primary transition-transform duration-state-change"></span>
                    </button>
                  </td>
                </tr>

                
                <tr data-rule-id="rule-3" data-status="active" data-mode="swr" data-search="product catalog api /api/v2/catalog/* get" className="hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">drag_indicator</span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">#3</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Product Catalog API</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">/api/v2/catalog/* · GET</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-nav-active text-accent border border-accent/20">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Stale-While-Revalidate</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">5m</span>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">30m SWR</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-success tabular-nums">91.2%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">184K</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button type="button" role="switch" aria-checked="true" aria-label="Toggle Product Catalog API" data-toggle-rule="rule-3" className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-success-solid transition-colors duration-state-change">
                      <span className="inline-block h-3.5 w-3.5 translate-x-4 rounded-full bg-on-primary transition-transform duration-state-change"></span>
                    </button>
                  </td>
                </tr>

                
                <tr data-rule-id="rule-4" data-status="active" data-mode="cache" data-search="marketing landing pages /pricing /docs/*" className="hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">drag_indicator</span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">#4</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Marketing Landing Pages</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">/, /pricing, /docs/*</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container-highest text-on-surface border border-outline-variant">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Edge Cache + Vary</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">1h</span>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">10m browser</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">88.6%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">96.4K</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button type="button" role="switch" aria-checked="true" aria-label="Toggle Marketing Landing Pages" data-toggle-rule="rule-4" className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-success-solid transition-colors duration-state-change">
                      <span className="inline-block h-3.5 w-3.5 translate-x-4 rounded-full bg-on-primary transition-transform duration-state-change"></span>
                    </button>
                  </td>
                </tr>

                
                <tr data-rule-id="rule-5" data-status="active" data-mode="bypass" data-search="auth session endpoints /api/auth/* /oauth/*" className="hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">drag_indicator</span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">#5</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Auth &amp; Session Endpoints</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">/api/auth/*, /oauth/*</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-warning text-on-warning">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Bypass Cache</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">0s</span>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">no-store</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">0.0%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">42.1K</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button type="button" role="switch" aria-checked="true" aria-label="Toggle Auth and Session Endpoints" data-toggle-rule="rule-5" className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-success-solid transition-colors duration-state-change">
                      <span className="inline-block h-3.5 w-3.5 translate-x-4 rounded-full bg-on-primary transition-transform duration-state-change"></span>
                    </button>
                  </td>
                </tr>

                
                <tr data-rule-id="rule-6" data-status="active" data-mode="bypass" data-search="checkout cart mutations /api/checkout/* post put" className="hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">drag_indicator</span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">#6</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Checkout &amp; Cart Mutations</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">/api/checkout/* · POST, PUT</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-warning text-on-warning">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Bypass Cache</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">0s</span>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">private</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">0.0%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">28.9K</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button type="button" role="switch" aria-checked="true" aria-label="Toggle Checkout and Cart Mutations" data-toggle-rule="rule-6" className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-success-solid transition-colors duration-state-change">
                      <span className="inline-block h-3.5 w-3.5 translate-x-4 rounded-full bg-on-primary transition-transform duration-state-change"></span>
                    </button>
                  </td>
                </tr>

                
                <tr data-rule-id="rule-7" data-status="paused" data-mode="swr" data-search="graphql read queries /graphql op=getfeed" className="hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">drag_indicator</span>
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">#7</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">GraphQL Read Queries</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">/graphql?op=GetFeed</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant border border-outline-variant">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Cache by Query</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">2m</span>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">5m SWR</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">74.5%</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface-variant tabular-nums">19.2K</span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button type="button" role="switch" aria-checked="false" aria-label="Toggle GraphQL Read Queries" data-toggle-rule="rule-7" className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-surface-container-highest border border-outline-variant transition-colors duration-state-change">
                      <span className="inline-block h-3.5 w-3.5 translate-x-1 rounded-full bg-on-surface-variant transition-transform duration-state-change"></span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        
        <section aria-label="Rule configuration and purge tools" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          
          <article className="lg:col-span-7 h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <h2 id="inspector-title" data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Static Assets Immutable</h2>
                  <span id="inspector-priority" data-design-text-token="mono-sm" className="font-mono text-mono-sm px-1.5 py-0.5 rounded-sm bg-nav-active text-accent border border-accent/20">#1</span>
                </div>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Click any rule row above to inspect its match expression, cache key, and headers.</p>
              </div>
              <button id="edit-rule-btn" type="button" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">edit</span>
                <span data-design-text-token="label-md" className="font-label text-label-md">Edit Rule</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex flex-col gap-1.5">
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Match Expression</span>
                <code id="inspector-expr" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface break-all">http.request.uri.path matches &#34;^/static/.*&#34;</code>
              </div>
              <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex flex-col gap-1.5">
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Cache Key Composition</span>
                <code id="inspector-key" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface break-all">scheme + host + path + accept-encoding</code>
              </div>
            </div>

            <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Injected Edge Response Headers</span>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-success">Origin Shield: Mumbai &amp; Frankfurt</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span id="inspector-header-1" data-design-text-token="mono-sm" className="font-mono text-mono-sm px-2 py-1 rounded bg-surface-container border border-outline-variant text-on-surface">Cache-Control: public, max-age=2592000, immutable</span>
                <span id="inspector-header-2" data-design-text-token="mono-sm" className="font-mono text-mono-sm px-2 py-1 rounded bg-surface-container border border-outline-variant text-on-surface">X-EdgeX-Tier: L1-Edge</span>
              </div>
            </div>

            
            <div className="pt-3 border-t border-outline-variant flex flex-wrap items-center gap-2">
              <label htmlFor="test-url-input" className="sr-only">Test URL path against cache rules</label>
              <input id="test-url-input" type="text" defaultValue="https://acme.io/static/app.84f2c.js" className="flex-1 min-w-[200px] px-3 py-1.5 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary" />
              <button id="test-url-btn" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[15px] text-accent" aria-hidden="true">play_arrow</span>
                <span data-design-text-token="label-md" className="font-label text-label-md">Test Match</span>
              </button>
              <span id="test-url-result" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-success">Matched #1 · HIT (30d)</span>
            </div>
          </article>

          
          <article id="purge-panel" className="lg:col-span-5 h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Quick Cache Purge</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Global invalidation propagates in &lt; 150ms</p>
              </div>
              <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant border border-outline-variant">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">Instant</span>
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <label htmlFor="purge-target-input" data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Purge by URL prefix or Cache-Tag</label>
              <div className="flex items-center gap-2">
                <input id="purge-target-input" type="text" placeholder="/static/* or tag:catalog-v2" className="flex-1 px-3 py-1.5 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary" />
                <button id="purge-submit-btn" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change shrink-0">
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">bolt</span>
                  <span data-design-text-token="label-md" className="font-label text-label-md">Purge</span>
                </button>
              </div>
              <p id="purge-feedback" data-design-text-token="body-sm" className="font-body text-body-sm text-on-success hidden">Purged across 142 edge PoPs in 118ms.</p>
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Recent Invalidations</span>
              <div className="flex items-center justify-between py-1">
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">/static/*</span>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">18m ago · Rishabh S.</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">tag:catalog-v2</span>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">2h ago · CI Webhook</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface">/pricing</span>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">6h ago · Rishabh S.</span>
              </div>
            </div>
          </article>
        </section>

      </main>
    </div>
  </div>

  
  <div id="rule-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-heading" className="hidden fixed inset-0 z-50 flex justify-end bg-surface/80">
    <div id="rule-drawer-backdrop" className="flex-1"></div>
    <div className="w-full max-w-lg min-h-[1024px] bg-surface-container-low border-l border-outline-variant flex flex-col justify-between overflow-y-auto" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div className="p-gutter-lg flex flex-col gap-5">
        
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-outline-variant">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h2 id="drawer-heading" data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">Create Cache Rule</h2>
              <span id="drawer-badge" data-design-text-token="mono-sm" className="font-mono text-mono-sm px-1.5 py-0.5 rounded-sm bg-nav-active text-accent border border-accent/20">New</span>
            </div>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Evaluated in priority order across all 142 edge PoPs.</p>
          </div>
          <button id="drawer-close-btn" type="button" aria-label="Close rule editor" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
          </button>
        </div>

        
        <form id="rule-editor-form" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="drawer-rule-name" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Rule Name</label>
            <input id="drawer-rule-name" type="text" defaultValue="Static Assets Immutable" className="w-full px-3 py-2 rounded bg-surface-container border border-outline-variant font-body text-body-md text-on-surface focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="drawer-rule-expr" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Match Expression</label>
            <textarea id="drawer-rule-expr" rows={2} className="w-full px-3 py-2 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary">http.request.uri.path matches &#34;^/static/.*&#34;</textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="drawer-rule-mode" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Cache Mode</label>
              <select id="drawer-rule-mode" className="w-full px-3 py-2 rounded bg-surface-container border border-outline-variant font-body text-body-md text-on-surface focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary">
                <option value="Cache Everything">Cache Everything</option>
                <option value="Stale-While-Revalidate">Stale-While-Revalidate</option>
                <option value="Edge Cache + Vary">Edge Cache + Vary</option>
                <option value="Bypass Cache">Bypass Cache</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="drawer-rule-ttl" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Edge TTL</label>
              <select id="drawer-rule-ttl" className="w-full px-3 py-2 rounded bg-surface-container border border-outline-variant font-mono text-mono-md text-on-surface focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary">
                <option value="30d">30 days (2592000s)</option>
                <option value="7d">7 days (604800s)</option>
                <option value="1h">1 hour (3600s)</option>
                <option value="5m">5 minutes (300s)</option>
                <option value="0s">0s (Bypass)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="drawer-rule-key" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Cache Key Composition</label>
            <input id="drawer-rule-key" type="text" defaultValue="scheme + host + path + accept-encoding" className="w-full px-3 py-2 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-primary" />
          </div>

          <div className="p-3 rounded-lg bg-surface-container border border-outline-variant flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Origin Shielding</span>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Route cache misses through Mumbai &amp; Frankfurt L2 shield</span>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
              <span data-design-text-token="label-sm" className="font-label text-label-sm">Enabled</span>
            </span>
          </div>
        </form>
      </div>

      
      <div className="p-gutter-lg border-t border-outline-variant bg-surface-container flex items-center justify-between gap-3">
        <span id="drawer-save-status" data-design-text-token="body-sm" className="font-body text-body-sm text-on-success hidden">Rule saved &amp; queued for edge sync.</span>
        <div className="flex items-center gap-2 ml-auto">
          <button id="drawer-cancel-btn" type="button" className="px-3.5 py-2 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest transition-colors duration-state-change">
            <span data-design-text-token="label-md" className="font-label text-label-md">Cancel</span>
          </button>
          <button id="drawer-save-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">check</span>
            <span data-design-text-token="label-md" className="font-label text-label-md">Save &amp; Deploy</span>
          </button>
        </div>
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
            <option value="Cache Rules Sync (#1-#7)">Cache Rules Sync (#1-#7)</option>
            <option value="Edge Worker v2.4.2">Edge Worker v2.4.2 (Production)</option>
            <option value="WAF &amp; Rate Limit Policy">WAF &amp; Rate Limit Policy</option>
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
