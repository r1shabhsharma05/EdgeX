import { useEffect, useRef } from 'react';
import { initOverview } from './interactions';
import { useQuery } from '@tanstack/react-query';
import { getOverview } from '../../services/api';
import LiveThroughputChart from '../../components/LiveThroughputChart';
import SearchForm from '../../components/SearchForm';
import { useUiStore } from '../../store/ui';

function Sidebar() {
  return (
<aside className="overview-sidebar w-[228px] shrink-0 min-h-[1024px] bg-surface-container-low border-r border-outline-variant flex flex-col justify-between" data-stitch-vh="min-h-[1024px]===min-h-screen">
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
          <a href="/" aria-current="page" className="flex items-center gap-2.5 px-2.5 py-2 rounded bg-nav-active text-on-nav-active border border-accent/20">
            <span className="material-symbols-outlined text-[17px] text-accent" style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden="true">grid_view</span>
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

export default function Overview() {
  const started = useRef(false);
  const setScreen = useUiStore((state) => state.setScreen);
  const setMapTab = useUiStore((state) => state.setMapTab);
  const { data } = useQuery({ queryKey: ['overview'], queryFn: getOverview });
  useEffect(() => {
    document.title = 'EdgeX — Overview';
    document.body.className = 'bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary';
    setScreen('overview');
    if (!data || started.current) return;
    started.current = true;
    void (async () => {
      await import('../../vendor/map-bundle.js');
      initOverview();
      (['traffic', 'latency', 'errors'] as const).forEach((tab) => {
        document.getElementById(`tab-${tab}`)?.addEventListener('click', () => setMapTab(tab));
      });
    })();
  }, [data, setScreen, setMapTab]);
  return (
    <>
    <div className="min-h-[1024px] w-full flex bg-surface" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <Sidebar />


    
    <div className="flex-1 min-w-0 flex flex-col">
      
      <header className="overview-topbar h-14 px-gutter-lg bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Overview</span>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
            <div className="relative">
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

          <div className="relative">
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

        
        <div className="flex-1 max-w-md">
          <button id="global-search-trigger" type="button" aria-label="Search domains, nodes, rules" className="w-full flex items-center justify-between px-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface transition-colors duration-state-change">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">search</span>
              <span data-design-text-token="body-sm" className="font-body text-body-sm">Search domains, nodes, rules...</span>
            </span>
            <kbd data-design-text-token="mono-sm" className="font-mono text-mono-sm px-1.5 py-0.5 rounded-sm bg-surface-container-high border border-outline-variant text-on-surface-variant">⌘K</kbd>
          </button>
        </div>

        
        <div className="flex items-center gap-2">
          <div className="relative">
            <button id="global-time-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" aria-expanded="false" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">schedule</span>
              <span id="global-time-label" data-design-text-token="label-md" className="font-label text-label-md">Last 24 hours</span>
              <span className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">keyboard_arrow_down</span>
            </button>
            <div id="global-time-menu" className="hidden absolute right-0 top-full mt-2 w-44 rounded-md bg-surface-container-high border border-outline-variant py-1 z-40">
              <button type="button" data-range="1h" data-label="Last 1 hour" className="global-time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Last 1 hour</button>
              <button type="button" data-range="6h" data-label="Last 6 hours" className="global-time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Last 6 hours</button>
              <button type="button" data-range="24h" data-label="Last 24 hours" className="global-time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active">Last 24 hours</button>
              <button type="button" data-range="7d" data-label="Last 7 days" className="global-time-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest">Last 7 days</button>
            </div>
          </div>

          <button id="replay-animations-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Refresh telemetry" title="Refresh &amp; replay animations" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">refresh</span>
          </button>

          <div className="relative">
            <button id="notifications-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Notifications" aria-expanded="false" className="relative inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">notifications</span>
              <span id="notifications-dot" className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-accent"></span>
            </button>
            <div id="notifications-popover" className="hidden absolute right-0 top-full mt-2 w-80 rounded-lg bg-surface-container-high border border-outline-variant p-3 z-40">
              <div className="flex items-center justify-between pb-2 border-b border-outline-variant">
                <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Alerts &amp; Notifications</span>
                <button id="mark-all-read-btn" type="button" className="font-label text-label-sm text-accent hover:underline">Mark all read</button>
              </div>
              <div className="divide-y divide-outline-variant mt-1">
                <div className="py-2 flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-warning-solid mt-1.5 shrink-0"></span>
                  <div>
                    <p className="font-body text-body-sm text-on-surface">us-east-1 CPU threshold (75%) exceeded</p>
                    <span className="font-mono text-mono-sm text-on-surface-variant">4m ago · Virginia IAD</span>
                  </div>
                </div>
                <div className="py-2 flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-success-solid mt-1.5 shrink-0"></span>
                  <div>
                    <p className="font-body text-body-sm text-on-surface">TLS 1.3 cert renewed for api.acme.io</p>
                    <span className="font-mono text-mono-sm text-on-surface-variant">42m ago · Auto-SSL</span>
                  </div>
                </div>
                <div className="py-2 flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0"></span>
                  <div>
                    <p className="font-body text-body-sm text-on-surface">Cache purge completed for /static/*</p>
                    <span className="font-mono text-mono-sm text-on-surface-variant">18m ago · 142 PoPs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <button id="help-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Documentation" aria-expanded="false" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">help</span>
            </button>
            <div id="help-popover" className="hidden absolute right-0 top-full mt-2 w-64 rounded-lg bg-surface-container-high border border-outline-variant p-3 z-40">
              <p className="font-title text-title-sm text-on-surface mb-2">Quick Shortcuts</p>
              <div className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                <div className="flex items-center justify-between"><span>Global Search</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">⌘K</kbd></div>
                <div className="flex items-center justify-between"><span>Fullscreen Map</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">F</kbd></div>
                <div className="flex items-center justify-between"><span>Refresh Telemetry</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">R</kbd></div>
                <div className="flex items-center justify-between"><span>Close Overlays</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">Esc</kbd></div>
              </div>
            </div>
          </div>

          <button id="deploy-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">add</span>
            <span data-design-text-token="label-md" className="font-label text-label-md">Deploy</span>
          </button>

          <button id="profile-btn" type="button" aria-label="User profile" className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center ml-1 hover:border-accent/50 transition-colors duration-state-change">
            <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface">RS</span>
          </button>
        </div>
      </header>

      
      <main className="overview-main p-gutter-lg flex flex-col gap-gutter-md">
        <div className="overview-first-screen">

        
        <section aria-label="Key telemetry metrics" className="overview-kpi-row grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">

          
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="relative overflow-hidden min-w-0 box-border rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">Requests</span>
                <span className="material-symbols-outlined text-[14px] text-on-surface-variant shrink-0" aria-hidden="true">info</span>
              </div>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums shrink-0">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">+12.4%</span>
              </span>
            </header>
            <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="1.24" data-decimals="2" data-suffix="M">0.00M</p>
            <div className="mt-auto flex items-end justify-between gap-2 min-w-0">
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant min-w-0">vs 1.10M yesterday</p>
              <div className="kpi-sparkline w-[108px] max-w-[46%] min-w-0 h-10 shrink overflow-hidden box-border" data-sparkline="requests" data-points="12,18,16,28,24,38,33,48,43,58" data-color="#E87A3E" data-height="40" data-stroke-width="1.75" data-fill-opacity="0.34" aria-hidden="true"></div>
            </div>
          </article>

          
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="relative overflow-hidden min-w-0 box-border rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">Cache HIT</span>
                <span className="material-symbols-outlined text-[14px] text-on-surface-variant shrink-0" aria-hidden="true">info</span>
              </div>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums shrink-0">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">+2.1%</span>
              </span>
            </header>
            <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="94.2" data-decimals="1" data-suffix="%">0.0%</p>
            <div className="flex items-center gap-2 min-w-0 w-full">
              <div className="flex-1 min-w-0 h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                <div className="h-full w-[94.2%] rounded-full bg-accent"></div>
              </div>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums shrink-0">94.2%</span>
            </div>
            <div className="mt-auto flex items-end justify-between gap-2 min-w-0">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant tabular-nums min-w-0">1.17M hits · 72K misses</span>
              <div className="kpi-sparkline w-[76px] max-w-[36%] min-w-0 h-6 shrink overflow-hidden box-border" data-sparkline="cache-hit" data-points="18,24,22,30,27,36,42" data-color="#E87A3E" data-height="24" data-stroke-width="1.6" data-fill-opacity="0.28" aria-hidden="true"></div>
            </div>
          </article>

          
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="relative overflow-hidden min-w-0 box-border rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">Nodes</span>
                <span className="material-symbols-outlined text-[14px] text-on-surface-variant shrink-0" aria-hidden="true">info</span>
              </div>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success shrink-0">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">All healthy</span>
              </span>
            </header>
            <div className="flex items-center gap-2.5 min-w-0">
              <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="3" data-decimals="0" data-suffix="/3">0/3</p>
              <div className="flex items-center gap-1.5 shrink-0" aria-label="Mumbai, Frankfurt, Virginia healthy">
                <span className="w-2 h-2 rounded-full bg-success-solid" title="Mumbai: Healthy"></span>
                <span className="w-2 h-2 rounded-full bg-success-solid" title="Frankfurt: Healthy"></span>
                <span className="w-2 h-2 rounded-full bg-success-solid" title="Virginia: Healthy"></span>
              </div>
            </div>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant min-w-0">Mumbai · Frankfurt · Virginia</p>
            <div className="mt-auto w-full max-w-full min-w-0 flex items-center gap-2 pt-1 box-border" role="group" aria-label="Regional node health indicators">
              <div className="flex-[5] min-w-0 h-1.5 rounded-full bg-success-solid" title="Mumbai"></div>
              <div className="flex-[3] min-w-0 flex items-center gap-1" title="Frankfurt">
                <div className="flex-[2] min-w-0 h-1.5 rounded-full bg-success-solid"></div>
                <div className="flex-1 min-w-0 h-1.5 rounded-full bg-success-solid"></div>
              </div>
              <div className="flex-[2] min-w-0 flex items-center gap-1" title="Virginia">
                <div className="flex-1 min-w-0 h-1.5 rounded-full bg-success-solid"></div>
                <div className="flex-1 min-w-0 h-1.5 rounded-full bg-success-solid"></div>
              </div>
            </div>
          </article>

          
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="relative overflow-hidden min-w-0 box-border rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface-variant">P95 Latency</span>
                <span className="material-symbols-outlined text-[14px] text-on-surface-variant shrink-0" aria-hidden="true">info</span>
              </div>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success tabular-nums shrink-0">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">-18ms</span>
              </span>
            </header>
            <p data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="38" data-decimals="0" data-suffix="ms">0ms</p>
            <div className="mt-auto flex items-end justify-between gap-2 min-w-0">
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant min-w-0">TTFB · edge response</p>
              <div className="kpi-sparkline w-[108px] max-w-[46%] min-w-0 h-10 shrink overflow-hidden box-border" data-sparkline="p95-latency" data-points="58,54,50,43,36,29,22" data-color="#22C55E" data-height="40" data-stroke-width="1.75" data-fill-opacity="0.30" aria-hidden="true"></div>
            </div>
          </article>
        </section>

        
        <section className="overview-map-row grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

          
          <div id="map-fullscreen-backdrop" className="hidden fixed inset-0 z-40 bg-surface/85 backdrop-blur-sm"></div>

          
          <article id="global-edge-network-card" className="lg:col-span-8 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-3">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Global Edge Network</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Live traffic distribution · 142 PoPs · anycast routing</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                
                <div data-component-id="tabs-horizontal" data-component-type="tabs" data-component-variant="horizontal">
                  <div role="tablist" aria-label="Network metric views" className="inline-flex items-center p-0.5 rounded bg-surface-container-low border border-outline-variant gap-0.5">
                    <button role="tab" id="tab-traffic" aria-selected="true" data-map-tab="traffic" className="map-tab-btn px-3 py-1 rounded-sm bg-nav-active text-on-surface border border-accent/50 transition-colors duration-state-change">
                      <span data-design-text-token="label-md" className="font-label text-label-md">Traffic</span>
                    </button>
                    <button role="tab" id="tab-latency" aria-selected="false" data-map-tab="latency" className="map-tab-btn px-3 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                      <span data-design-text-token="label-md" className="font-label text-label-md">Latency</span>
                    </button>
                    <button role="tab" id="tab-errors" aria-selected="false" data-map-tab="errors" className="map-tab-btn px-3 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                      <span data-design-text-token="label-md" className="font-label text-label-md">Errors</span>
                    </button>
                  </div>
                </div>

                
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-success-solid"></span>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Healthy</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent"></span>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">High load</span>
                  </span>
                </div>

                <button id="map-fullscreen-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
                  <span id="map-fullscreen-icon" className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">fullscreen</span>
                  <span id="map-fullscreen-label" data-design-text-token="label-sm" className="font-label text-label-sm">View map</span>
                </button>
              </div>
            </header>

            
            <div id="map-container-box" style={{"backgroundColor": "#080D16"}} className="relative flex-1 min-h-[380px] rounded border border-outline-variant overflow-hidden select-none">
              
              <div id="map-pan-zoom-stage" className="relative w-full h-full min-h-[380px] origin-center transition-transform duration-150 ease-out cursor-grab active:cursor-grabbing">
                <svg id="edge-world-map" viewBox="0 0 840 380" className="w-full h-full min-h-[380px] block" preserveAspectRatio="xMidYMid meet" aria-label="Global Edge Network World Map">
                  <defs>
                    <pattern id="land-dots-pattern" width="4" height="4" patternUnits="userSpaceOnUse">
                      <circle cx="1.6" cy="1.6" r="0.82" fill="#52607A" opacity="0.58" />
                    </pattern>
                    <clipPath id="land-clip"></clipPath>
                    <radialGradient id="glow-orange" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#E87A3E" stopOpacity="0.85" />
                      <stop offset="40%" stopColor="#E87A3E" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#E87A3E" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="glow-green" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity="0.8" />
                      <stop offset="40%" stopColor="#22C55E" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="glow-pop-orange" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#E87A3E" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#E87A3E" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="glow-pop-green" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  
                  <rect width="840" height="380" fill="#080D16" />

                  
                  <g id="map-grid-layer" fill="none" stroke="#182234" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.7"></g>

                  
                  <g id="map-countries-layer"></g>

                  
                  <g id="map-dots-layer" clipPath="url(#land-clip)">
                    <rect x="0" y="0" width="840" height="380" fill="url(#land-dots-pattern)" />
                  </g>

                  
                  <g id="map-routes-layer" fill="none" strokeLinecap="round"></g>

                  
                  <g id="secondary-pops"></g>

                  
                  <g id="primary-hubs"></g>
                </svg>

                
                <div id="hub-callout-usa" className="absolute left-[22.6%] top-[48%] -translate-x-1/2 px-2.5 py-1.5 rounded bg-surface-container-high/95 border border-outline-variant flex flex-col items-center pointer-events-none">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-2.5 rounded-none shrink-0" viewBox="0 0 18 12" aria-hidden="true">
                      <rect width="18" height="12" fill="#B22234" />
                      <rect y="1.7" width="18" height="1.5" fill="#FFFFFF" />
                      <rect y="5" width="18" height="1.5" fill="#FFFFFF" />
                      <rect y="8.4" width="18" height="1.5" fill="#FFFFFF" />
                      <rect width="8" height="6.5" fill="#3C3B6E" />
                    </svg>
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">USA</span>
                  </div>
                  <span id="hub-usa-metric" data-design-text-token="mono-md" className="font-mono text-mono-md text-on-warning tabular-nums">88ms</span>
                </div>

                <div id="hub-callout-eu" className="absolute left-[50.7%] top-[39%] -translate-x-1/2 px-2.5 py-1.5 rounded bg-surface-container-high/95 border border-outline-variant flex flex-col items-center pointer-events-none">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-2.5 rounded-none shrink-0" viewBox="0 0 18 12" aria-hidden="true">
                      <rect width="18" height="12" fill="#1D4ED8" />
                      <circle cx="9" cy="6" r="3.2" fill="none" stroke="#FACC15" strokeWidth="1" strokeDasharray="1 1.4" />
                    </svg>
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Europe</span>
                  </div>
                  <span id="hub-eu-metric" data-design-text-token="mono-md" className="font-mono text-mono-md text-on-success tabular-nums">41ms</span>
                </div>

                <div id="hub-callout-in" className="absolute left-[69.5%] top-[56%] -translate-x-1/2 px-2.5 py-1.5 rounded bg-surface-container-high/95 border border-outline-variant flex flex-col items-center pointer-events-none">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-2.5 rounded-none shrink-0" viewBox="0 0 18 12" aria-hidden="true">
                      <rect width="18" height="4" fill="#F97316" />
                      <rect y="4" width="18" height="4" fill="#FFFFFF" />
                      <rect y="8" width="18" height="4" fill="#16A34A" />
                      <circle cx="9" cy="6" r="1.4" fill="#1D4ED8" />
                    </svg>
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">India</span>
                  </div>
                  <span id="hub-in-metric" data-design-text-token="mono-md" className="font-mono text-mono-md text-on-success tabular-nums">12ms</span>
                </div>
              </div>

              
              <div id="map-node-tooltip" className="hidden absolute z-20 pointer-events-none px-3 py-2 rounded-md bg-surface-container-highest/95 border border-outline-variant min-w-[168px]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span id="map-tt-name" data-design-text-token="label-md" className="font-label text-label-md text-on-surface"></span>
                  <span id="map-tt-code" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant"></span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span id="map-tt-status" data-design-text-token="label-sm" className="font-label text-label-sm"></span>
                  <span id="map-tt-metric" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums"></span>
                </div>
                <div id="map-tt-sub" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant mt-0.5 tabular-nums"></div>
              </div>

              
              <div className="absolute top-3 right-3 z-10 flex items-center gap-1">
                <span id="map-zoom-badge" data-design-text-token="mono-sm" className="font-mono text-mono-sm px-2 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant tabular-nums">115%</span>
                <button id="map-zoom-in" type="button" aria-label="Zoom in map" title="Zoom in" className="w-7 h-7 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest flex items-center justify-center transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add</span>
                </button>
                <button id="map-zoom-out" type="button" aria-label="Zoom out map" title="Zoom out" className="w-7 h-7 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest flex items-center justify-center transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">remove</span>
                </button>
                <button id="map-zoom-reset" type="button" aria-label="Reset map zoom" title="Reset zoom" className="w-7 h-7 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest flex items-center justify-center transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">center_focus_strong</span>
                </button>
                <button id="map-layers-btn" type="button" aria-label="Toggle map layers" title="Toggle grid &amp; route layers" className="w-7 h-7 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest flex items-center justify-center transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">layers</span>
                </button>
              </div>

              
              <div className="absolute bottom-3 left-3 z-10 flex flex-col gap-1 pointer-events-none">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Edge requests</span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">1.24M</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-0.5 bg-on-surface-variant"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Primary routes</span>
                </div>
              </div>

              
              <div className="absolute bottom-3 right-3 z-10 px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant flex items-center gap-1.5 pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-success-solid"></span>
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Updated 12s ago</span>
              </div>
            </div>
          </article>

          
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="relative overflow-hidden min-w-0 box-border lg:col-span-4 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-3">
            <header className="flex items-center justify-between">
              <div>
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Node Health</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Real-time status</p>
              </div>
              <button type="button" aria-label="Node health options" className="text-on-surface-variant hover:text-on-surface">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">more_horiz</span>
              </button>
            </header>

            <div className="flex flex-col gap-3">
              
              <div data-node-link="mumbai" className="pb-3 border-b border-outline-variant flex flex-col gap-2 cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success-solid"></span>
                    <div>
                      <p data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Mumbai</p>
                      <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">India · ap-south-1</p>
                    </div>
                  </div>
                  <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Operational</span>
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div className="grid grid-cols-3 gap-3 flex-1">
                    <div>
                      <p data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums count-up" data-target="12" data-decimals="0" data-suffix="ms">0ms</p>
                      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Latency</p>
                    </div>
                    <div>
                      <p data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums count-up" data-target="486" data-decimals="0" data-suffix="K">0K</p>
                      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Requests</p>
                    </div>
                    <div>
                      <p data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">99.99%</p>
                      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Uptime</p>
                    </div>
                  </div>
                  <svg width="64" height="22" viewBox="0 0 64 22" className="shrink-0" aria-hidden="true">
                    <path pathLength="100" className="chart-line-draw" d="M2 16 L12 12 L22 14 L32 8 L42 13 L52 7 L62 11" fill="none" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              
              <div data-node-link="frankfurt" className="pb-3 border-b border-outline-variant flex flex-col gap-2 cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success-solid"></span>
                    <div>
                      <p data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Frankfurt</p>
                      <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">Europe · eu-central-1</p>
                    </div>
                  </div>
                  <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Operational</span>
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div className="grid grid-cols-3 gap-3 flex-1">
                    <div>
                      <p data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums count-up" data-target="41" data-decimals="0" data-suffix="ms">0ms</p>
                      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Latency</p>
                    </div>
                    <div>
                      <p data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums count-up" data-target="312" data-decimals="0" data-suffix="K">0K</p>
                      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Requests</p>
                    </div>
                    <div>
                      <p data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">99.98%</p>
                      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Uptime</p>
                    </div>
                  </div>
                  <svg width="64" height="22" viewBox="0 0 64 22" className="shrink-0" aria-hidden="true">
                    <path pathLength="100" className="chart-line-draw" d="M2 14 L12 16 L22 10 L32 13 L42 7 L52 11 L62 9" fill="none" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              
              <div data-node-link="virginia" className="pb-3 border-b border-outline-variant flex flex-col gap-2 cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-warning-solid"></span>
                    <div>
                      <p data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Virginia</p>
                      <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">USA · us-east-1</p>
                    </div>
                  </div>
                  <span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-warning text-on-warning">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Degraded</span>
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div className="grid grid-cols-3 gap-3 flex-1">
                    <div>
                      <p data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums count-up" data-target="88" data-decimals="0" data-suffix="ms">0ms</p>
                      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Latency</p>
                    </div>
                    <div>
                      <p data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums count-up" data-target="442" data-decimals="0" data-suffix="K">0K</p>
                      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Requests</p>
                    </div>
                    <div>
                      <p data-design-text-token="mono-md" className="font-mono text-mono-md text-on-surface tabular-nums">99.92%</p>
                      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">Uptime</p>
                    </div>
                  </div>
                  <div className="w-20 flex flex-col gap-1 shrink-0">
                    <div className="flex items-center justify-between gap-1.5">
                      <div className="flex-1 h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                        <div className="h-full w-[78%] rounded-full bg-accent bar-fill-animate"></div>
                      </div>
                      <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">78%</span>
                    </div>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-warning flex items-center gap-0.5 whitespace-nowrap">
                      <span className="material-symbols-outlined text-[12px]" aria-hidden="true">warning</span>
                      <span>High CPU</span>
                    </span>
                  </div>
                </div>
              </div>

              
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex items-center justify-between gap-2 min-w-0">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Live Throughput</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span id="live-throughput-value" data-design-text-token="title-md" className="font-title text-title-md text-on-surface tabular-nums count-up" data-target="18.4" data-decimals="1" data-suffix="k req/s">0.0k req/s</span>
                    <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-1.5 py-0.5 rounded bg-success text-on-success tabular-nums">
                      <span id="live-throughput-delta" data-design-text-token="label-sm" className="font-label text-label-sm">+8%</span>
                    </span>
                  </div>
                </div>
                <LiveThroughputChart />
              </div>
            </div>

            <footer className="pt-2 border-t border-outline-variant text-center">
              <a href="/edge-network/" className="inline-flex items-center gap-1 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">View all nodes</span>
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_forward</span>
              </a>
            </footer>
          </article>
        </section>

        
        <section className="overview-bottom-row grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

          
          <article className="relative overflow-hidden min-w-0 box-border lg:col-span-5 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-3">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Requests over time</h2>
                <p id="req-time-subtitle" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">All zones · per minute</p>
              </div>
              <div className="relative shrink-0">
                <button id="req-range-btn" type="button" aria-haspopup="listbox" aria-expanded="false" className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
                  <span id="req-range-label" data-design-text-token="label-sm" className="font-label text-label-sm">Last 24h</span>
                  <span className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">keyboard_arrow_down</span>
                </button>
                <div id="req-range-menu" role="listbox" aria-label="Select time range" className="hidden absolute right-0 mt-1 w-32 rounded bg-surface-container-high border border-outline-variant py-1 z-20">
                  <button type="button" role="option" data-range="1h" className="req-range-option w-full text-left px-3 py-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Last 1h</span>
                  </button>
                  <button type="button" role="option" data-range="6h" className="req-range-option w-full text-left px-3 py-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Last 6h</span>
                  </button>
                  <button type="button" role="option" data-range="24h" aria-selected="true" className="req-range-option w-full text-left px-3 py-1.5 text-on-surface bg-nav-active transition-colors duration-state-change">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Last 24h</span>
                  </button>
                  <button type="button" role="option" data-range="7d" className="req-range-option w-full text-left px-3 py-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Last 7d</span>
                  </button>
                </div>
              </div>
            </header>

            <div id="req-chart-wrap" className="relative w-full max-w-full min-w-0 h-[168px] overflow-hidden box-border">
              
              <div id="req-chart-tooltip" className="absolute left-[48%] top-0 -translate-x-1/2 px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant flex items-center gap-2 z-10 pointer-events-none transition-all duration-state-change">
                <span className="w-2 h-2 rounded-full bg-accent shrink-0"></span>
                <span id="req-tooltip-time" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">14:20</span>
                <span id="req-tooltip-val" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">86.2K req/min</span>
              </div>

              <svg id="requests-time-svg" width="100%" height="168" viewBox="0 0 460 150" style={{"width": "100%", "height": "168px", "display": "block"}} className="w-full max-w-full h-full block overflow-hidden" preserveAspectRatio="none" aria-label="Requests over time chart">
                <defs>
                  <linearGradient id="req-time-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E87A3E" stopOpacity="0.48" />
                    <stop offset="70%" stopColor="#E87A3E" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#E87A3E" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="req-time-green-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22C55E" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                  </linearGradient>
                </defs>

                
                <line x1="38" y1="26" x2="452" y2="26" stroke="#1F242E" strokeWidth="1" />
                <line x1="38" y1="74" x2="452" y2="74" stroke="#1F242E" strokeWidth="1" />
                <line x1="38" y1="122" x2="452" y2="122" stroke="#1F242E" strokeWidth="1" />

                
                <text id="req-y-top" x="30" y="30" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">1M</text>
                <text id="req-y-mid" x="30" y="78" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">500K</text>
                <text id="req-y-bot" x="30" y="125" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">0</text>

                
                <path id="req-green-area" className="chart-area-fade" d="M38 104 L76 101 L114 98 L152 93 L190 88 L228 83 L266 86 L304 82 L342 78 L380 76 L418 79 L452 75 L452 122 L38 122 Z" fill="url(#req-time-green-area)" />
                <path id="req-green-line" pathLength="100" className="chart-line-draw" d="M38 104 L76 101 L114 98 L152 93 L190 88 L228 83 L266 86 L304 82 L342 78 L380 76 L418 79 L452 75" fill="none" stroke="#22C55E" strokeWidth="1.5" strokeOpacity="0.85" strokeLinecap="round" />

                
                <path id="req-orange-area" className="chart-area-fade" d="M38 108 L64 106 L92 103 L120 99 L148 92 L174 72 L198 52 L222 36 L246 44 L272 62 L300 78 L330 89 L364 94 L398 90 L426 93 L452 91 L452 122 L38 122 Z" fill="url(#req-time-area)" />
                <path id="req-orange-line" pathLength="100" className="chart-line-draw" d="M38 108 L64 106 L92 103 L120 99 L148 92 L174 72 L198 52 L222 36 L246 44 L272 62 L300 78 L330 89 L364 94 L398 90 L426 93 L452 91" fill="none" stroke="#E87A3E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

                
                <line id="req-crosshair" x1="222" y1="26" x2="222" y2="122" stroke="#E87A3E" strokeWidth="1.1" strokeDasharray="3 3" strokeOpacity="0.8" />
                <circle id="req-active-dot" cx="222" cy="36" r="4.5" fill="#E87A3E" stroke="#13161C" strokeWidth="2" />

                
                <text id="req-x-0" x="38" y="141" textAnchor="start" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">00:00</text>
                <text id="req-x-1" x="142" y="141" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">06:00</text>
                <text id="req-x-2" x="245" y="141" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">12:00</text>
                <text id="req-x-3" x="348" y="141" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">18:00</text>
                <text id="req-x-4" x="452" y="141" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">Now</text>
              </svg>
            </div>
          </article>

          
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="relative overflow-hidden min-w-0 box-border lg:col-span-4 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-3">
            <header>
              <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Cache Performance</h2>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Breakdown</p>
            </header>

            <div className="flex items-center justify-between gap-4 min-w-0">
              
              <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 100 100" width="112" height="112" style={{"width": "112px", "height": "112px", "display": "block"}} className="w-full h-full -rotate-90" aria-label="Cache performance donut chart">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#1A1E27" strokeWidth="11" />
                  
                  <circle id="cache-donut-reval" cx="50" cy="50" r="38" fill="none" stroke="#4B5563" strokeWidth="11" strokeDasharray="0 238.76" strokeDashoffset="-234.70" style={{"opacity": 0}} />
                  
                  <circle id="cache-donut-miss" cx="50" cy="50" r="38" fill="none" stroke="#6B7280" strokeWidth="11" strokeDasharray="0 238.76" strokeDashoffset="-224.91" style={{"opacity": 0}} />
                  
                  <circle id="cache-donut-hit" cx="50" cy="50" r="38" fill="none" stroke="#E87A3E" strokeWidth="11" strokeLinecap="round" strokeDasharray="0 238.76" strokeDashoffset="0" style={{"opacity": 0}} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span id="cache-center-pct" data-design-text-token="title-md" className="font-title text-title-md text-on-surface tabular-nums">0.0%</span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">HIT</span>
                </div>
              </div>

              
              <div className="flex-1 min-w-0 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-accent shrink-0"></span>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface">HIT</span>
                  </span>
                  <span id="cache-legend-hit" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">0.0%</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-on-surface-variant shrink-0"></span>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">MISS</span>
                  </span>
                  <span id="cache-legend-miss" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">0.0%</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-outline shrink-0"></span>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">REVALIDATED</span>
                  </span>
                  <span id="cache-legend-reval" data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums">0.0%</span>
                </div>

                <div className="pt-2 mt-1 border-t border-outline-variant grid grid-cols-2 gap-x-3 gap-y-1">
                  <span id="cache-stat-hits" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant tabular-nums">1.17M hits</span>
                  <span id="cache-stat-misses" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant tabular-nums text-right">72K misses</span>
                  <span id="cache-stat-reval" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant tabular-nums">21K reval</span>
                  <span id="cache-stat-bypassed" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant tabular-nums text-right">Bypassed 12K</span>
                </div>
              </div>
            </div>

            <footer className="pt-2 border-t border-outline-variant text-center">
              <a href="/cache-rules/" className="text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">Cache rules</span>
              </a>
            </footer>
          </article>

          
          <article className="relative overflow-hidden min-w-0 box-border lg:col-span-3 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-3">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Top Regions</h2>
                <p id="top-regions-subtitle" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">By requests · 1.24M total</p>
              </div>
              <button type="button" aria-label="Region breakdown options" className="text-on-surface-variant hover:text-on-surface shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">more_horiz</span>
              </button>
            </header>

            <div id="top-regions-list" className="flex flex-col gap-3 min-w-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface w-20 shrink-0">India</span>
                <div className="flex-1 min-w-0 h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums w-12 text-right shrink-0">38.9%</span>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface w-20 shrink-0">USA</span>
                <div className="flex-1 min-w-0 h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums w-12 text-right shrink-0">35.6%</span>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface w-20 shrink-0">Europe</span>
                <div className="flex-1 min-w-0 h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums w-12 text-right shrink-0">18.2%</span>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface w-20 shrink-0">Singapore</span>
                <div className="flex-1 min-w-0 h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums w-12 text-right shrink-0">4.1%</span>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface w-20 shrink-0">Others</span>
                <div className="flex-1 min-w-0 h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums w-12 text-right shrink-0">3.2%</span>
              </div>
            </div>
          </article>

        </section>

        
        </div>

        <section aria-label="Latency percentiles and cache status" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

          
          <article className="relative overflow-hidden min-w-0 box-border lg:col-span-6 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-4">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Latency percentiles</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Edge TTFB distribution · Last 24h</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-success-solid"></span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">P50</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">P95</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-warning-solid"></span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">P99</span>
                </span>
              </div>
            </header>

            
            <div className="grid grid-cols-4 gap-2 min-w-0">
              <div className="rounded bg-surface-container-low border border-outline-variant px-3 py-2 min-w-0">
                <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">P50</p>
                <p data-design-text-token="title-md" className="font-title text-title-md text-on-surface tabular-nums">14ms</p>
              </div>
              <div className="rounded bg-surface-container-low border border-outline-variant px-3 py-2 min-w-0">
                <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">P90</p>
                <p data-design-text-token="title-md" className="font-title text-title-md text-on-surface tabular-nums">29ms</p>
              </div>
              <div className="rounded bg-surface-container-low border border-outline-variant px-3 py-2 min-w-0">
                <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">P95</p>
                <p data-design-text-token="title-md" className="font-title text-title-md text-accent tabular-nums">38ms</p>
              </div>
              <div className="rounded bg-surface-container-low border border-outline-variant px-3 py-2 min-w-0">
                <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">P99</p>
                <p data-design-text-token="title-md" className="font-title text-title-md text-on-warning tabular-nums">64ms</p>
              </div>
            </div>

            
            <div className="relative w-full max-w-full min-w-0 h-[148px] overflow-hidden box-border">
              <svg width="100%" height="148" viewBox="0 0 520 148" style={{"width": "100%", "height": "148px", "display": "block"}} className="w-full max-w-full h-full block overflow-hidden" preserveAspectRatio="none" aria-label="Latency percentiles chart">
                <defs>
                  <linearGradient id="lat-p99-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F97316" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="lat-p95-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E87A3E" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#E87A3E" stopOpacity="0" />
                  </linearGradient>
                </defs>
                
                <line x1="36" y1="18" x2="512" y2="18" stroke="#1F242E" strokeWidth="1" />
                <line x1="36" y1="54" x2="512" y2="54" stroke="#1F242E" strokeWidth="1" />
                <line x1="36" y1="90" x2="512" y2="90" stroke="#1F242E" strokeWidth="1" />
                <line x1="36" y1="124" x2="512" y2="124" stroke="#1F242E" strokeWidth="1" />

                
                <text x="30" y="22" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">80ms</text>
                <text x="30" y="58" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">50ms</text>
                <text x="30" y="94" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">25ms</text>
                <text x="30" y="127" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">0</text>

                
                <path className="chart-area-fade" d="M36 42 L95 45 L154 38 L213 31 L272 24 L331 35 L390 40 L449 33 L512 37 L512 124 L36 124 Z" fill="url(#lat-p99-grad)" />
                <path pathLength="100" className="lat-p99-draw" d="M36 42 L95 45 L154 38 L213 31 L272 24 L331 35 L390 40 L449 33 L512 37" fill="none" stroke="#F97316" strokeWidth="1.6" strokeDasharray="4 3" strokeLinecap="round" />

                
                <path className="chart-area-fade" d="M36 74 L95 72 L154 68 L213 60 L272 56 L331 64 L390 69 L449 71 L512 73 L512 124 L36 124 Z" fill="url(#lat-p95-grad)" />
                <path pathLength="100" className="chart-line-draw" d="M36 74 L95 72 L154 68 L213 60 L272 56 L331 64 L390 69 L449 71 L512 73" fill="none" stroke="#E87A3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                
                <path pathLength="100" className="chart-line-draw" d="M36 105 L95 104 L154 102 L213 100 L272 99 L331 103 L390 104 L449 102 L512 103" fill="none" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

                
                <text x="36" y="142" textAnchor="start" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">00:00</text>
                <text x="155" y="142" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">06:00</text>
                <text x="274" y="142" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">12:00</text>
                <text x="393" y="142" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">18:00</text>
                <text x="512" y="142" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">Now</text>
              </svg>
            </div>
          </article>

          
          <article className="relative overflow-hidden min-w-0 box-border lg:col-span-6 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-4">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Cache status</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Response state distribution · 1.24M responses</p>
              </div>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success shrink-0">
                <span data-design-text-token="label-sm" className="font-label text-label-sm">0.0% Hit Ratio</span>
              </span>
            </header>

            
            <div className="flex flex-col gap-2 min-w-0">
              <div className="w-full h-3 rounded-full bg-surface-container-highest overflow-hidden flex gap-0.5">
                <div className="h-full bg-accent" style={{"width": "0%"}} title="HIT: 89.0%"></div>
                <div className="h-full bg-success-solid" style={{"width": "0%"}} title="STALE: 5.2%"></div>
                <div className="h-full bg-on-surface-variant" style={{"width": "0%"}} title="MISS: 4.1%"></div>
                <div className="h-full bg-outline" style={{"width": "0%"}} title="BYPASSED: 1.7%"></div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-on-surface-variant">
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums">HIT 0.00M</span>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm tabular-nums">STALE 0K</span>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm tabular-nums">MISS 0K</span>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm tabular-nums">BYPASS 0K</span>
              </div>
            </div>

            
            <div className="relative w-full max-w-full min-w-0 h-[148px] overflow-hidden box-border">
              <svg width="100%" height="148" viewBox="0 0 520 148" style={{"width": "100%", "height": "148px", "display": "block"}} className="w-full max-w-full h-full block overflow-hidden" preserveAspectRatio="none" aria-label="Cache status breakdown chart">
                <line x1="36" y1="20" x2="512" y2="20" stroke="#1F242E" strokeWidth="1" />
                <line x1="36" y1="72" x2="512" y2="72" stroke="#1F242E" strokeWidth="1" />
                <line x1="36" y1="124" x2="512" y2="124" stroke="#1F242E" strokeWidth="1" />

                <text x="30" y="24" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">100%</text>
                <text x="30" y="76" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">50%</text>
                <text x="30" y="127" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">0%</text>

                
                <rect x="46" y="124" width="22" height="0" data-target-h="90" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.88" />
                <rect x="46" y="32" width="22" height="0" data-target-h="6" data-base-y="32" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="86" y="124" width="22" height="0" data-target-h="92" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.88" />
                <rect x="86" y="30" width="22" height="0" data-target-h="5" data-base-y="30" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="126" y="124" width="22" height="0" data-target-h="88" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.88" />
                <rect x="126" y="34" width="22" height="0" data-target-h="7" data-base-y="34" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="166" y="124" width="22" height="0" data-target-h="94" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.90" />
                <rect x="166" y="28" width="22" height="0" data-target-h="4" data-base-y="28" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="206" y="124" width="22" height="0" data-target-h="96" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.92" />
                <rect x="206" y="26" width="22" height="0" data-target-h="4" data-base-y="26" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="246" y="124" width="22" height="0" data-target-h="93" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.90" />
                <rect x="246" y="29" width="22" height="0" data-target-h="5" data-base-y="29" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="286" y="124" width="22" height="0" data-target-h="89" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.88" />
                <rect x="286" y="33" width="22" height="0" data-target-h="7" data-base-y="33" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="326" y="124" width="22" height="0" data-target-h="94" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.90" />
                <rect x="326" y="28" width="22" height="0" data-target-h="4" data-base-y="28" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="366" y="124" width="22" height="0" data-target-h="97" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.94" />
                <rect x="366" y="25" width="22" height="0" data-target-h="3" data-base-y="25" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="406" y="124" width="22" height="0" data-target-h="95" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.92" />
                <rect x="406" y="27" width="22" height="0" data-target-h="4" data-base-y="27" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="446" y="124" width="22" height="0" data-target-h="96" data-base-y="124" rx="2" fill="#E87A3E" fillOpacity="0.94" />
                <rect x="446" y="26" width="22" height="0" data-target-h="4" data-base-y="26" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <rect x="486" y="124" width="22" height="0" data-target-h="98" data-base-y="124" rx="2" fill="#E87A3E" />
                <rect x="486" y="24" width="22" height="0" data-target-h="3" data-base-y="24" rx="1" fill="#6B7280" fillOpacity="0.7" />

                <text x="46" y="142" textAnchor="start" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">00:00</text>
                <text x="166" y="142" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">06:00</text>
                <text x="286" y="142" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">12:00</text>
                <text x="406" y="142" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">18:00</text>
                <text x="508" y="142" textAnchor="end" fill="#9CA3AF" fontSize="10" fontFamily="JetBrains Mono, monospace">Now</text>
              </svg>
            </div>
          </article>
        </section>

        
        <section aria-label="Top edge locations, origins, and recent events" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

          
          <article className="relative overflow-hidden min-w-0 box-border lg:col-span-4 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-3">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Top edge locations</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">By PoP traffic · 142 active PoPs</p>
              </div>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant shrink-0">TTFB</span>
            </header>

            <div className="flex flex-col gap-3 min-w-0">
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-success-solid shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface truncate">Mumbai · BOM</span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="w-20 h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                    <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                  </div>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums w-10 text-right">12ms</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-warning-solid shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface truncate">Virginia · IAD</span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="w-20 h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                    <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                  </div>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-warning tabular-nums w-10 text-right">88ms</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-success-solid shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface truncate">Frankfurt · FRA</span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="w-20 h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                    <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                  </div>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums w-10 text-right">41ms</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-success-solid shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface truncate">Singapore · SIN</span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="w-20 h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                    <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                  </div>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums w-10 text-right">24ms</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-success-solid shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface truncate">Tokyo · NRT</span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="w-20 h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                    <div className="h-full rounded-full bg-accent" style={{"width": "0%"}}></div>
                  </div>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums w-10 text-right">31ms</span>
                </div>
              </div>
            </div>
          </article>

          
          <article className="relative overflow-hidden min-w-0 box-border lg:col-span-4 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-3">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Origins</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Upstream health &amp; response time</p>
              </div>
              <a href="#origins" data-design-text-token="label-sm" className="font-label text-label-sm text-accent hover:underline shrink-0">Manage</a>
            </header>

            <div className="flex flex-col gap-2.5 min-w-0">
              <div className="rounded bg-surface-container-low border border-outline-variant px-3 py-2 flex items-center justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface truncate">origin-ap-01.acme.io</p>
                  <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">48ms avg · 0.00% err</p>
                </div>
                <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success shrink-0">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">Healthy</span>
                </span>
              </div>

              <div className="rounded bg-surface-container-low border border-outline-variant px-3 py-2 flex items-center justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface truncate">origin-eu-02.acme.io</p>
                  <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">62ms avg · 0.01% err</p>
                </div>
                <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success shrink-0">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">Healthy</span>
                </span>
              </div>

              <div className="rounded bg-surface-container-low border border-outline-variant px-3 py-2 flex items-center justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface truncate">origin-us-01.acme.io</p>
                  <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">194ms avg · 0.18% err</p>
                </div>
                <span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" className="inline-flex items-center px-2 py-0.5 rounded bg-warning text-on-warning shrink-0">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">Elevated</span>
                </span>
              </div>

              <div className="rounded bg-surface-container-low border border-outline-variant px-3 py-2 flex items-center justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface truncate">s3-media.acme.io</p>
                  <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">34ms avg · 0.00% err</p>
                </div>
                <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success shrink-0">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">Healthy</span>
                </span>
              </div>
            </div>
          </article>

          
          <article className="relative overflow-hidden min-w-0 box-border lg:col-span-4 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-3">
            <header className="flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Recent events</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Edge network audit &amp; alerts</p>
              </div>
              <a href="#log-explorer" data-design-text-token="label-sm" className="font-label text-label-sm text-accent hover:underline shrink-0">View logs</a>
            </header>

            <div className="flex flex-col divide-y divide-outline-variant min-w-0">
              <div className="py-2 first:pt-0 flex items-start justify-between gap-2 min-w-0">
                <div className="flex items-start gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-warning-solid mt-1.5 shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">us-east-1 CPU threshold (75%) exceeded</span>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">4m ago</span>
              </div>

              <div className="py-2 flex items-start justify-between gap-2 min-w-0">
                <div className="flex items-start gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">Cache purge completed for /static/*</span>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">18m ago</span>
              </div>

              <div className="py-2 flex items-start justify-between gap-2 min-w-0">
                <div className="flex items-start gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-success-solid mt-1.5 shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">TLS 1.3 cert renewed for api.acme.io</span>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">42m ago</span>
              </div>

              <div className="py-2 flex items-start justify-between gap-2 min-w-0">
                <div className="flex items-start gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-success-solid mt-1.5 shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">Auto-scaled +4 edge workers in Mumbai</span>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">1h ago</span>
              </div>

              <div className="py-2 last:pb-0 flex items-start justify-between gap-2 min-w-0">
                <div className="flex items-start gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-success-solid mt-1.5 shrink-0"></span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">BGP anycast route converged in FRA</span>
                </div>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">2h ago</span>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  </div>


  

  
  <div id="cmdk-modal" className="hidden fixed inset-0 z-50 flex items-start justify-center pt-20 px-4" role="dialog" aria-modal="true" aria-label="Global Search">
    <div id="cmdk-backdrop" className="fixed inset-0 bg-surface/80 backdrop-blur-sm"></div>
    <div className="relative w-full max-w-xl rounded-lg bg-surface-container-high border border-outline-variant overflow-hidden">
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-outline-variant">
        <SearchForm />
      </div>
      <div id="cmdk-results" className="p-2 max-h-80 overflow-y-auto flex flex-col gap-1"></div>
    </div>
  </div>

  
  <div id="deploy-modal" className="hidden fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-label="Deploy Edge Configuration">
    <div id="deploy-backdrop" className="fixed inset-0 bg-surface/80 backdrop-blur-sm"></div>
    <div className="relative w-full max-w-lg rounded-lg bg-surface-container-high border border-outline-variant p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-title text-title-md text-on-surface">Production Edge Rollout</h3>
          <p className="font-body text-body-sm text-on-surface-variant">Review pending configuration diff before syncing to 142 PoPs.</p>
        </div>
        <span className="font-mono text-mono-sm px-2 py-0.5 rounded bg-success text-on-success">v2.4.2 Ready</span>
      </div>

      <div className="rounded-lg bg-surface-container border border-outline-variant p-3 flex flex-col gap-1.5 font-mono text-mono-sm">
        <div className="text-on-surface-variant font-label text-label-sm mb-1">Pending Config Diff (3 changes)</div>
        <div className="text-on-success">+ cache.rule[&#34;/static/*&#34;].edge_ttl = &#34;30d&#34;</div>
        <div className="text-on-success">+ waf.rule[&#34;Block PHP Probes&#34;].enabled = true</div>
        <div className="text-on-warning">~ ssl.tls_1_3_zero_rtt = true (was false)</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Configuration Bundle</span>
          <select id="deploy-config" className="px-3 py-2 rounded bg-surface-container border border-outline-variant text-on-surface font-body text-body-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <option value="Edge Worker v2.4.2">Edge Worker v2.4.2 (Production)</option>
            <option value="Cache Rules Sync">Cache Rules Sync (#1-#7)</option>
            <option value="WAF &amp; Rate Limit Policy">WAF &amp; Rate Limit Policy</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Rollout Strategy</span>
          <select id="deploy-target" className="px-3 py-2 rounded bg-surface-container border border-outline-variant text-on-surface font-body text-body-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <option value="Canary 10% -&gt; 100% (142 PoPs)">Canary 10% → 100% (142 PoPs)</option>
            <option value="Instant All 142 PoPs">Instant All 142 PoPs</option>
            <option value="APAC Only (Mumbai, Singapore)">APAC Only (Mumbai, Singapore)</option>
          </select>
        </label>
      </div>

      <div id="deploy-progress-wrap" className="hidden flex flex-col gap-1.5">
        <div className="flex items-center justify-between font-mono text-mono-sm">
          <span id="deploy-progress-label" className="text-accent">Validating bundle...</span>
          <span id="deploy-progress-pct" className="text-on-surface">35%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
          <div id="deploy-progress-bar" className="h-full w-[35%] rounded-full bg-accent transition-all duration-300"></div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant">
        <button id="deploy-rollback" type="button" className="px-3 py-1.5 rounded bg-warning text-on-warning border border-warning-solid/30 font-label text-label-sm hover:opacity-90">Rollback to v2.4.0</button>
        <div className="flex items-center gap-2">
          <button id="deploy-cancel" type="button" className="px-3 py-1.5 rounded bg-surface-container border border-outline-variant font-label text-label-md text-on-surface-variant hover:text-on-surface">Cancel</button>
          <button id="deploy-confirm" type="button" className="px-3.5 py-1.5 rounded bg-primary text-on-primary border border-accent/40 font-label text-label-md hover:bg-primary/90">Deploy Now</button>
        </div>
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
