import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { initSslTls } from './interactions';
import { getSslTls } from '../../services/api';
import { useUiStore } from '../../store/ui';

// SSL / TLS screen: supplied zip design exact, React stack me convert.
// Profile RS / Rishabh Sharma design me pehle se sahi hai.
export default function SslTls() {
  const started = useRef(false);
  const setScreen = useUiStore((state) => state.setScreen);
  const { data } = useQuery({ queryKey: ['ssl-tls'], queryFn: getSslTls });
  useEffect(() => {
    document.title = 'EdgeX — SSL / TLS';
    document.body.className = 'bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary';
    setScreen('ssl-tls');
    if (!data || started.current) return;
    started.current = true;
    initSslTls();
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
          <a href="/ssl-tls/" aria-current="page" className="flex items-center gap-2.5 px-2.5 py-2 rounded bg-nav-active text-on-nav-active border border-accent/20">
            <span className="material-symbols-outlined text-[17px] text-accent" style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden="true">verified_user</span>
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
            <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface whitespace-nowrap">SSL / TLS</span>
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

          <button id="refresh-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Refresh certificate status" className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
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
                  <div className="text-on-surface">*.api.acme.io renews in 14 days</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">Auto-renewal queued · Let&#39;s Encrypt</div>
                </div>
                <div className="p-2 rounded bg-surface-container border border-outline-variant">
                  <div className="text-on-surface">TLS 1.3 0-RTT enabled on acme-platform</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">1h ago · 142 PoPs synced</div>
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
                <div className="flex justify-between"><span>Issue Certificate</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">N</kbd></div>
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

        
        <section aria-label="SSL/TLS header" className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2.5">
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">SSL / TLS & Edge Certificates</h1>
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success text-on-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>
                <span id="header-mode-badge" data-design-text-token="label-sm" className="font-label text-label-sm">Full (Strict)</span>
              </span>
            </div>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">End-to-end encryption, automated edge certificates, TLS 1.3 cipher suites, and origin mTLS verification across 142 PoPs.</p>
          </div>
          <div className="flex items-center gap-2">
            <button id="upload-cert-btn" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">upload_file</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Upload Custom Cert</span>
            </button>
            <button id="issue-cert-btn" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">add_moderator</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Issue Edge Certificate</span>
            </button>
          </div>
        </section>

        
        <section aria-label="SSL/TLS metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Active Certificates</span>
              <span className="material-symbols-outlined text-[16px] text-on-success" aria-hidden="true">verified</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span id="kpi-cert-count" data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="6" data-decimals="0" data-suffix="">6</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">100% valid</span>
            </div>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">4 Edge managed · 2 Custom</span>
          </article>

          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">TLS 1.3 Traffic Share</span>
              <span className="material-symbols-outlined text-[16px] text-accent" aria-hidden="true">lock</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="98.4" data-decimals="1" data-suffix="%">98.4%</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">+1.2%</span>
            </div>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">1.6% TLS 1.2 · 0% legacy</span>
          </article>

          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">TLS Handshake P95</span>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">speed</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="11" data-decimals="0" data-suffix="ms">11ms</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">0-RTT active</span>
            </div>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">ECDSA P-256 session resumption</span>
          </article>

          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Next Auto-Renewal</span>
              <span className="material-symbols-outlined text-[16px] text-on-warning" aria-hidden="true">autorenew</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="14" data-decimals="0" data-suffix="d">14d</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-warning">Queued</span>
            </div>
            <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">*.api.acme.io</span>
          </article>
        </section>

        
        <section aria-label="Encryption mode" className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">SSL/TLS Encryption Mode</h2>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Controls how EdgeX encrypts traffic between clients, edge PoPs, and your origin servers.</p>
            </div>
            <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">Client → EdgeX PoP → Origin</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <button type="button" data-ssl-mode="Off" className="ssl-mode-card text-left p-3 rounded-md bg-surface-container-low border border-outline-variant hover:border-outline transition-colors duration-state-change flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Off (Not secure)</span>
                <span className="ssl-mode-dot w-2.5 h-2.5 rounded-full border border-outline"></span>
              </div>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">No encryption applied. Redirects HTTPS to HTTP.</span>
            </button>

            <button type="button" data-ssl-mode="Flexible" className="ssl-mode-card text-left p-3 rounded-md bg-surface-container-low border border-outline-variant hover:border-outline transition-colors duration-state-change flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Flexible</span>
                <span className="ssl-mode-dot w-2.5 h-2.5 rounded-full border border-outline"></span>
              </div>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Encrypts browser-to-edge only; plain HTTP to origin.</span>
            </button>

            <button type="button" data-ssl-mode="Full" className="ssl-mode-card text-left p-3 rounded-md bg-surface-container-low border border-outline-variant hover:border-outline transition-colors duration-state-change flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Full</span>
                <span className="ssl-mode-dot w-2.5 h-2.5 rounded-full border border-outline"></span>
              </div>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">End-to-end encryption using self-signed origin certs.</span>
            </button>

            <button type="button" data-ssl-mode="Full (Strict)" className="ssl-mode-card text-left p-3 rounded-md bg-nav-active border border-accent/60 transition-colors duration-state-change flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Full (Strict)</span>
                <span className="ssl-mode-dot w-2.5 h-2.5 rounded-full bg-accent"></span>
              </div>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Enforces valid CA or EdgeX Origin CA certificates.</span>
            </button>
          </div>
        </section>

        
        <section aria-label="SSL/TLS workspace tabs" className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-2">
            <div role="tablist" aria-label="SSL/TLS sections" className="flex items-center gap-1">
              <button type="button" role="tab" aria-selected="true" data-tab="certs" className="ssl-tab px-3 py-1.5 rounded bg-nav-active text-on-nav-active border border-accent/20 font-label text-label-md">Edge Certificates</button>
              <button type="button" role="tab" aria-selected="false" data-tab="settings" className="ssl-tab px-3 py-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-md">TLS Settings</button>
              <button type="button" role="tab" aria-selected="false" data-tab="origin-ca" className="ssl-tab px-3 py-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-md">Origin Certificates</button>
              <button type="button" role="tab" aria-selected="false" data-tab="mtls" className="ssl-tab px-3 py-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-md">Client mTLS</button>
            </div>

            <div id="cert-filter-controls" className="flex items-center gap-2">
              <div className="relative">
                <span className="material-symbols-outlined text-[15px] text-on-surface-variant absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true">search</span>
                <input id="cert-search-input" type="text" placeholder="Filter hostnames..." className="pl-8 pr-3 py-1.5 rounded bg-surface-container border border-outline-variant font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-52" />
              </div>
              <select id="cert-status-filter" aria-label="Filter certificate status" className="px-2.5 py-1.5 rounded bg-surface-container border border-outline-variant font-label text-label-md text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <option value="all">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Expiring Soon">Expiring Soon</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          
          <div id="panel-certs" className="ssl-panel rounded-lg bg-surface-container border border-outline-variant overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low">
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant">Hostname / SANs</th>
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant">Type</th>
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant">Issuer & Key</th>
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant">Status</th>
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant">Expires</th>
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant text-right">Actions</th>
                  </tr>
                </thead>
                <tbody id="cert-table-body" className="divide-y divide-outline-variant">
                  <tr className="cert-row hover:bg-surface-container-high/50 transition-colors duration-state-change" data-domain="*.acme.io, acme.io" data-status="Active" data-type="Universal Edge" data-issuer="Let&#39;s Encrypt E5" data-key="ECDSA P-256" data-expires="2027-03-18" data-serial="04:9A:2F:8E:C1:77:B2:10">
                    <td className="px-4 py-3">
                      <div className="font-mono text-mono-sm text-on-surface">*.acme.io</div>
                      <div className="font-body text-body-sm text-on-surface-variant">+ acme.io (2 SANs)</div>
                    </td>
                    <td className="px-4 py-3 font-body text-body-sm text-on-surface">Universal Edge</td>
                    <td className="px-4 py-3">
                      <div className="font-body text-body-sm text-on-surface">Let&#39;s Encrypt E5</div>
                      <div className="font-mono text-mono-sm text-on-surface-variant">ECDSA P-256</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>Active
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-mono-sm text-on-surface tabular-nums">84 days</td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" className="inspect-cert-btn px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant font-label text-label-sm text-on-surface hover:border-accent">Inspect</button>
                    </td>
                  </tr>

                  <tr className="cert-row hover:bg-surface-container-high/50 transition-colors duration-state-change" data-domain="*.api.acme.io, api.acme.io" data-status="Expiring Soon" data-type="Dedicated Edge" data-issuer="Google Trust Services" data-key="ECDSA P-256" data-expires="2027-01-07" data-serial="19:F4:08:A2:5D:33:9E:04">
                    <td className="px-4 py-3">
                      <div className="font-mono text-mono-sm text-on-surface">*.api.acme.io</div>
                      <div className="font-body text-body-sm text-on-surface-variant">+ api.acme.io (Auto-renew queued)</div>
                    </td>
                    <td className="px-4 py-3 font-body text-body-sm text-on-surface">Dedicated Edge</td>
                    <td className="px-4 py-3">
                      <div className="font-body text-body-sm text-on-surface">Google Trust Services</div>
                      <div className="font-mono text-mono-sm text-on-surface-variant">ECDSA P-256</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-warning text-on-warning font-label text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-warning-solid"></span>Expiring Soon
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-mono-sm text-on-warning tabular-nums">14 days</td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" className="inspect-cert-btn px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant font-label text-label-sm text-on-surface hover:border-accent">Inspect</button>
                    </td>
                  </tr>

                  <tr className="cert-row hover:bg-surface-container-high/50 transition-colors duration-state-change" data-domain="cdn.acme.io, assets.acme.io" data-status="Active" data-type="Universal Edge" data-issuer="Let&#39;s Encrypt E5" data-key="ECDSA P-256" data-expires="2027-02-28" data-serial="7C:11:90:4B:E8:02:6F:1A">
                    <td className="px-4 py-3">
                      <div className="font-mono text-mono-sm text-on-surface">cdn.acme.io</div>
                      <div className="font-body text-body-sm text-on-surface-variant">+ assets.acme.io</div>
                    </td>
                    <td className="px-4 py-3 font-body text-body-sm text-on-surface">Universal Edge</td>
                    <td className="px-4 py-3">
                      <div className="font-body text-body-sm text-on-surface">Let&#39;s Encrypt E5</div>
                      <div className="font-mono text-mono-sm text-on-surface-variant">ECDSA P-256</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>Active
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-mono-sm text-on-surface tabular-nums">66 days</td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" className="inspect-cert-btn px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant font-label text-label-sm text-on-surface hover:border-accent">Inspect</button>
                    </td>
                  </tr>

                  <tr className="cert-row hover:bg-surface-container-high/50 transition-colors duration-state-change" data-domain="checkout.acme.io" data-status="Active" data-type="Custom EV" data-issuer="DigiCert EV CA" data-key="RSA 2048" data-expires="2027-11-12" data-serial="88:D2:41:09:FE:12:4A:7C">
                    <td className="px-4 py-3">
                      <div className="font-mono text-mono-sm text-on-surface">checkout.acme.io</div>
                      <div className="font-body text-body-sm text-on-surface-variant">PCI-DSS dedicated endpoint</div>
                    </td>
                    <td className="px-4 py-3 font-body text-body-sm text-on-surface">Custom EV</td>
                    <td className="px-4 py-3">
                      <div className="font-body text-body-sm text-on-surface">DigiCert EV CA</div>
                      <div className="font-mono text-mono-sm text-on-surface-variant">RSA 2048</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>Active
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-mono-sm text-on-surface tabular-nums">323 days</td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" className="inspect-cert-btn px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant font-label text-label-sm text-on-surface hover:border-accent">Inspect</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          
          <div id="panel-settings" className="ssl-panel hidden grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
            <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex items-center justify-between gap-4">
              <div>
                <h3 data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Always Use HTTPS</h3>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Redirect all HTTP requests to HTTPS with a 301 status code at the edge.</p>
              </div>
              <button type="button" role="switch" aria-checked="true" data-setting="Always Use HTTPS" className="tls-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                <span className="w-5 h-5 rounded-full bg-on-primary"></span>
              </button>
            </article>

            <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex items-center justify-between gap-4">
              <div>
                <h3 data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">TLS 1.3 with 0-RTT</h3>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Enable fastest handshake resumption for returning clients across all PoPs.</p>
              </div>
              <button type="button" role="switch" aria-checked="true" data-setting="TLS 1.3 0-RTT" className="tls-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                <span className="w-5 h-5 rounded-full bg-on-primary"></span>
              </button>
            </article>

            <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex items-center justify-between gap-4">
              <div>
                <h3 data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">HTTP Strict Transport Security (HSTS)</h3>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Enforce HTTPS via Strict-Transport-Security header (max-age=31536000; includeSubDomains).</p>
              </div>
              <button type="button" role="switch" aria-checked="true" data-setting="HSTS" className="tls-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                <span className="w-5 h-5 rounded-full bg-on-primary"></span>
              </button>
            </article>

            <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex items-center justify-between gap-4">
              <div>
                <h3 data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Minimum TLS Version</h3>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Reject legacy handshakes below the protocol version.</p>
              </div>
              <select id="min-tls-select" aria-label="Minimum TLS Version" className="px-3 py-1.5 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <option value="TLS 1.2">TLS 1.2 (Recommended)</option>
                <option value="TLS 1.3">TLS 1.3 Only</option>
                <option value="TLS 1.1">TLS 1.1 (Legacy)</option>
              </select>
            </article>
          </div>

          
          <div id="panel-origin-ca" className="ssl-panel hidden rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">EdgeX Origin CA Certificates</h3>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Long-lived (15-year) certificates installed on upstream origin servers to authenticate EdgeX PoP connections.</p>
              </div>
              <button id="gen-origin-ca-btn" type="button" className="px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90">Generate Origin Cert</button>
            </div>
            <div className="divide-y divide-outline-variant border-t border-outline-variant">
              <div className="py-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">origin-ap-01.acme.io</div>
                  <div className="font-body text-body-sm text-on-surface-variant">ECDSA P-256 · Issued 2025-04-12 · Expires 2040-04-12</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm">Installed</span>
              </div>
              <div className="py-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">origin-eu-02.acme.io</div>
                  <div className="font-body text-body-sm text-on-surface-variant">ECDSA P-256 · Issued 2025-06-03 · Expires 2040-06-03</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm">Installed</span>
              </div>
              <div className="py-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">origin-us-01.acme.io</div>
                  <div className="font-body text-body-sm text-on-surface-variant">RSA 2048 · Issued 2024-11-19 · Expires 2039-11-19</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm">Installed</span>
              </div>
            </div>
          </div>

          
          <div id="panel-mtls" className="ssl-panel hidden rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Mutual TLS (mTLS) Client Authentication</h3>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Require client certificates at the edge before forwarding requests to sensitive API routes.</p>
              </div>
              <button id="add-mtls-btn" type="button" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-md hover:border-accent">Add mTLS Hostname</button>
            </div>
            <div className="divide-y divide-outline-variant border-t border-outline-variant">
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">api.acme.io/v2/internal/*</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Root CA: acme-internal-ca · 142 PoPs enforced</div>
                </div>
                <button type="button" role="switch" aria-checked="true" data-setting="mTLS api.acme.io" className="tls-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                  <span className="w-5 h-5 rounded-full bg-on-primary"></span>
                </button>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">admin.acme.io/*</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Root CA: acme-corp-sso-ca · Hardware key backed</div>
                </div>
                <button type="button" role="switch" aria-checked="true" data-setting="mTLS admin.acme.io" className="tls-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                  <span className="w-5 h-5 rounded-full bg-on-primary"></span>
                </button>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  </div>

  
  <div id="cert-drawer" className="hidden fixed inset-0 z-50 flex justify-end bg-surface/80">
    <div className="w-full max-w-md bg-surface-container-low border-l border-outline-variant min-h-[1024px] p-6 flex flex-col justify-between" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
          <div>
            <h2 id="drawer-domain" className="font-title text-title-md text-on-surface">*.acme.io</h2>
            <p id="drawer-type" className="font-body text-body-sm text-on-surface-variant">Universal Edge Certificate</p>
          </div>
          <button id="close-drawer-btn" type="button" aria-label="Close certificate details" className="p-1.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
          </button>
        </div>

        <div className="rounded-md bg-surface-container border border-outline-variant p-3.5 flex flex-col gap-2.5">
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Status</span><span id="drawer-status" className="font-label text-label-sm text-on-success">Active</span></div>
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Issuer</span><span id="drawer-issuer" className="font-body text-body-sm text-on-surface">Let&#39;s Encrypt E5</span></div>
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Key Algorithm</span><span id="drawer-key" className="font-mono text-mono-sm text-on-surface">ECDSA P-256</span></div>
          <div className="flex justify-between"><span className="font-label text-label-sm text-on-surface-variant">Expires On</span><span id="drawer-expires" className="font-mono text-mono-sm text-on-surface">2027-03-18</span></div>
          <div className="flex flex-col gap-1 pt-2 border-t border-outline-variant">
            <span className="font-label text-label-sm text-on-surface-variant">Serial Number</span>
            <span id="drawer-serial" className="font-mono text-mono-sm text-on-surface break-all">04:9A:2F:8E:C1:77:B2:10</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-4 border-t border-outline-variant">
        <button id="drawer-renew-btn" type="button" className="flex-1 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90">Force Renew Now</button>
        <button id="drawer-download-btn" type="button" className="px-4 py-2 rounded bg-surface-container border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container-high">Copy PEM</button>
      </div>
    </div>
  </div>

  
  <div id="issue-cert-modal" className="hidden fixed inset-0 z-50 flex items-center justify-center bg-surface/80 p-4">
    <div className="w-full max-w-md rounded-lg bg-surface-container border border-outline-variant p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-title text-title-md text-on-surface">Issue Edge Certificate</h2>
        <button id="close-issue-modal" type="button" aria-label="Close modal" className="text-on-surface-variant hover:text-on-surface">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
        </button>
      </div>
      <form id="issue-cert-form" className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">Hostnames (comma separated)</span>
          <input id="new-cert-domain" type="text" required placeholder="shop.acme.io, *.shop.acme.io" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">Validation Method</span>
          <select id="new-cert-validation" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <option value="TXT">DNS TXT Record (Automatic)</option>
            <option value="HTTP">HTTP-01 Edge Challenge</option>
          </select>
        </label>
        <div className="flex justify-end gap-2 pt-2">
          <button id="cancel-issue-modal" type="button" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant font-label text-label-md text-on-surface">Cancel</button>
          <button type="submit" className="px-4 py-1.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90">Issue Certificate</button>
        </div>
      </form>
    </div>
  </div>

  
  <div id="upload-cert-modal" className="hidden fixed inset-0 z-50 flex items-center justify-center bg-surface/80 p-4">
    <div className="w-full max-w-lg rounded-lg bg-surface-container border border-outline-variant p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-title text-title-md text-on-surface">Upload Custom Certificate</h2>
          <p className="font-body text-body-sm text-on-surface-variant">Paste your PEM-encoded certificate chain and private key.</p>
        </div>
        <button id="close-upload-modal" type="button" aria-label="Close upload modal" className="text-on-surface-variant hover:text-on-surface">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
        </button>
      </div>
      <form id="upload-cert-form" className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">Primary Hostname</span>
          <input id="custom-cert-domain" type="text" required placeholder="pay.acme.io" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">Certificate Chain (PEM)</span>
          <textarea id="custom-cert-pem" rows={3} required placeholder="-----BEGIN CERTIFICATE-----
MIIFazCCA1OgAwIBAgIRAIIQz7DSQONZRGPgu2OCiwAwDQYJKoZIhvcNAQELBQAw...
-----END CERTIFICATE-----" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"></textarea>
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">Private Key (PKCS#8 / RSA / ECDSA)</span>
          <textarea id="custom-cert-key" rows={3} required placeholder="-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7...
-----END PRIVATE KEY-----" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"></textarea>
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">Bundle Method</span>
          <select id="custom-cert-bundle" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <option value="Ubiquitous">Ubiquitous (Maximum compatibility)</option>
            <option value="Optimal">Optimal (Modern browsers)</option>
            <option value="Force">User Defined (Keep exact chain)</option>
          </select>
        </label>
        <div className="flex justify-end gap-2 pt-2">
          <button id="cancel-upload-modal" type="button" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant font-label text-label-md text-on-surface">Cancel</button>
          <button type="submit" className="px-4 py-1.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90">Upload & Activate</button>
        </div>
      </form>
    </div>
  </div>

  
  <div id="global-search-modal" className="hidden fixed inset-0 z-50 flex items-start justify-center pt-20 bg-surface/80 p-4">
    <div className="w-full max-w-lg rounded-lg bg-surface-container border border-outline-variant overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-outline-variant">
        <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">search</span>
        <input id="global-search-input" type="text" placeholder="Search certificates, domains, TLS settings..." className="w-full bg-transparent border-0 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded" />
        <kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant">ESC</kbd>
      </div>
      <div id="global-search-results" className="p-2 flex flex-col gap-1 max-h-64 overflow-y-auto">
        <button type="button" className="search-jump w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between">
          <span className="font-mono text-mono-sm text-on-surface">*.acme.io</span>
          <span className="font-label text-label-sm text-on-success">Active Edge Cert</span>
        </button>
        <button type="button" className="search-jump w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between">
          <span className="font-mono text-mono-sm text-on-surface">*.api.acme.io</span>
          <span className="font-label text-label-sm text-on-warning">Expiring in 14d</span>
        </button>
        <button type="button" className="search-jump w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between">
          <span className="font-body text-body-sm text-on-surface">TLS 1.3 0-RTT & HSTS</span>
          <span className="font-label text-label-sm text-on-surface-variant">TLS Settings</span>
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
