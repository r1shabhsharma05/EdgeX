import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { initWaf } from './interactions';
import { getWaf } from '../../services/api';
import { useUiStore } from '../../store/ui';

// WAF & Security screen: supplied zip design exact, React stack me convert.
// Profile RS / Rishabh Sharma design me pehle se sahi hai.
export default function Waf() {
  const started = useRef(false);
  const setScreen = useUiStore((state) => state.setScreen);
  const { data } = useQuery({ queryKey: ['waf'], queryFn: getWaf });
  useEffect(() => {
    document.title = 'EdgeX — WAF & Security';
    document.body.className = 'bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary';
    setScreen('waf');
    if (!data || started.current) return;
    started.current = true;
    initWaf();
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
          <a href="/log-explorer/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">terminal</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">Log Explorer</span>
          </a>
          <a href="/waf/" aria-current="page" className="flex items-center gap-2.5 px-2.5 py-2 rounded bg-nav-active text-on-nav-active border border-accent/20">
            <span className="material-symbols-outlined text-[17px] text-accent" style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden="true">shield</span>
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
            <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface whitespace-nowrap">WAF & Security</span>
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

          <button id="refresh-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Refresh WAF metrics" className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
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
                  <div className="text-on-surface">Credential stuffing burst mitigated</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">8m ago · 1,420 blocked</div>
                </div>
                <div className="p-2 rounded bg-surface-container border border-outline-variant">
                  <div className="text-on-surface">OWASP CRS v4.2 ruleset updated</div>
                  <div className="font-mono text-mono-sm text-on-surface-variant mt-0.5">2h ago · 142 PoPs synced</div>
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
                <div className="flex justify-between"><span>New WAF Rule</span><kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface">R</kbd></div>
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

        
        <section aria-label="WAF header" className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2.5">
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">WAF & Security Posture</h1>
              <span id="uam-badge" data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success text-on-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>
                <span data-design-text-token="label-sm" className="font-label text-label-sm">Shield Active · 142 PoPs</span>
              </span>
            </div>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Web Application Firewall rules, OWASP managed rulesets, rate limiting, and real-time DDoS mitigation.</p>
          </div>
          <div className="flex items-center gap-2">
            <button id="uam-btn" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px] text-on-warning" aria-hidden="true">emergency</span>
              <span id="uam-label" data-design-text-token="label-md" className="font-label text-label-md">Under Attack Mode: Off</span>
            </button>
            <button id="create-rule-btn" type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">add_moderator</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Create WAF Rule</span>
            </button>
          </div>
        </section>

        
        <section aria-label="Security metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Mitigated Threats (24h)</span>
              <span className="material-symbols-outlined text-[16px] text-accent" aria-hidden="true">gpp_good</span>
            </div>
            <div className="flex items-center gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="42.8" data-decimals="1" data-suffix="K">42.8K</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">-14.2%</span>
            </div>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">SQLi, XSS & bad-bot blocks</span>
          </article>

          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Blocked Bot Traffic</span>
              <span className="material-symbols-outlined text-[16px] text-on-warning" aria-hidden="true">smart_toy</span>
            </div>
            <div className="flex items-center gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="18.4" data-decimals="1" data-suffix="%">18.4%</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">Bot Fight ON</span>
            </div>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Verified crawlers allowed</span>
          </article>

          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Rate Limited Reqs</span>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">speed</span>
            </div>
            <div className="flex items-center gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface tabular-nums count-up" data-target="3190" data-decimals="0" data-suffix="" data-comma="1">3,190</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-warning">3 rules active</span>
            </div>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">429 responses served at edge</span>
          </article>

          <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">DDoS Mitigation</span>
              <span className="material-symbols-outlined text-[16px] text-on-success" aria-hidden="true">security</span>
            </div>
            <div className="flex items-center gap-2">
              <span data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface">L3/L4/L7</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">Auto</span>
            </div>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">0 origin saturation events</span>
          </article>
        </section>

        
        <section aria-label="WAF sections" className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-2">
            <div role="tablist" aria-label="WAF tabs" className="flex items-center gap-1">
              <button type="button" role="tab" aria-selected="true" data-tab="rules" className="waf-tab px-3 py-1.5 rounded bg-nav-active text-on-nav-active border border-accent/20 font-label text-label-md">Firewall Rules</button>
              <button type="button" role="tab" aria-selected="false" data-tab="managed" className="waf-tab px-3 py-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-md">Managed Rulesets</button>
              <button type="button" role="tab" aria-selected="false" data-tab="ratelimit" className="waf-tab px-3 py-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-md">Rate Limiting</button>
              <button type="button" role="tab" aria-selected="false" data-tab="events" className="waf-tab px-3 py-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-md">Security Events</button>
            </div>

            <div id="waf-filter-bar" className="flex items-center gap-2">
              <div className="relative">
                <span className="material-symbols-outlined text-[15px] text-on-surface-variant absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true">search</span>
                <input id="waf-search-input" type="text" placeholder="Filter rules..." className="pl-8 pr-3 py-1.5 rounded bg-surface-container border border-outline-variant font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-48" />
              </div>
              <select id="waf-action-filter" aria-label="Filter by rule action" className="px-2.5 py-1.5 rounded bg-surface-container border border-outline-variant font-label text-label-md text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <option value="all">All Actions</option>
                <option value="Block">Block</option>
                <option value="Challenge">Managed Challenge</option>
                <option value="Log">Log</option>
              </select>
            </div>
          </div>

          
          <div id="panel-rules" className="waf-panel rounded-lg bg-surface-container border border-outline-variant overflow-hidden">
            
            <div className="px-4 py-3 bg-surface-container-low/70 border-b border-outline-variant flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-accent" aria-hidden="true">science</span>
                <span className="font-label text-label-md text-on-surface">Rule Simulator</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 flex-1 justify-end">
                <input id="sim-waf-path" type="text" defaultValue="/wp-login.php" aria-label="Simulate request path" placeholder="/v2/checkout" className="px-2.5 py-1 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface w-44 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
                <input id="sim-waf-score" type="number" min="0" max="100" defaultValue="35" aria-label="Simulated threat score" className="px-2.5 py-1 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface w-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" title="Threat Score (0-100)" />
                <button id="sim-waf-run" type="button" className="px-3 py-1 rounded bg-surface-container-high border border-outline-variant font-label text-label-sm text-on-surface hover:border-accent">Test Request</button>
                <span id="sim-waf-result" className="px-2.5 py-1 rounded bg-warning text-on-warning font-mono text-mono-sm">Match: Block WordPress & PHP Probes (Block)</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low">
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant">Rule Name & Expression</th>
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant">Action</th>
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant">Hits (24h)</th>
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant">Enabled</th>
                    <th className="px-4 py-3 font-label text-label-sm text-on-surface-variant text-right">Remove</th>
                  </tr>
                </thead>
                <tbody id="waf-rules-body" className="divide-y divide-outline-variant">
                  <tr className="waf-rule-row hover:bg-surface-container-high/50 transition-colors duration-state-change" data-name="Block WordPress & PHP Probes" data-action="Block">
                    <td className="px-4 py-3">
                      <div className="font-title text-title-sm text-on-surface">Block WordPress & PHP Probes</div>
                      <div className="font-mono text-mono-sm text-on-surface-variant">(http.request.uri.path contains &#34;wp-login&#34;) or (ends_with &#34;.php&#34;)</div>
                    </td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded bg-warning text-on-warning font-label text-label-sm">Block</span></td>
                    <td className="px-4 py-3 font-mono text-mono-sm text-on-surface tabular-nums">14,820</td>
                    <td className="px-4 py-3">
                      <button type="button" role="switch" aria-checked="true" data-setting="Block PHP Probes" className="waf-toggle w-10 h-5 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end">
                        <span className="w-4 h-4 rounded-full bg-on-primary"></span>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" aria-label="Delete rule" className="delete-rule-btn text-on-surface-variant hover:text-on-warning"><span className="material-symbols-outlined text-[17px]">delete</span></button>
                    </td>
                  </tr>

                  <tr className="waf-rule-row hover:bg-surface-container-high/50 transition-colors duration-state-change" data-name="Challenge High-Risk ASNs on Checkout" data-action="Challenge">
                    <td className="px-4 py-3">
                      <div className="font-title text-title-sm text-on-surface">Challenge High-Risk ASNs on Checkout</div>
                      <div className="font-mono text-mono-sm text-on-surface-variant">(http.request.uri.path starts_with &#34;/v2/checkout&#34;) and (cf.threat_score gt 25)</div>
                    </td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded bg-surface-container-highest text-accent font-label text-label-sm">Challenge</span></td>
                    <td className="px-4 py-3 font-mono text-mono-sm text-on-surface tabular-nums">2,140</td>
                    <td className="px-4 py-3">
                      <button type="button" role="switch" aria-checked="true" data-setting="Challenge High-Risk ASNs" className="waf-toggle w-10 h-5 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end">
                        <span className="w-4 h-4 rounded-full bg-on-primary"></span>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" aria-label="Delete rule" className="delete-rule-btn text-on-surface-variant hover:text-on-warning"><span className="material-symbols-outlined text-[17px]">delete</span></button>
                    </td>
                  </tr>

                  <tr className="waf-rule-row hover:bg-surface-container-high/50 transition-colors duration-state-change" data-name="Log Unauthenticated Admin Access" data-action="Log">
                    <td className="px-4 py-3">
                      <div className="font-title text-title-sm text-on-surface">Log Unauthenticated Admin Access</div>
                      <div className="font-mono text-mono-sm text-on-surface-variant">(http.host eq &#34;admin.acme.io&#34;) and (not ssl.client_cert.presented)</div>
                    </td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant font-label text-label-sm">Log</span></td>
                    <td className="px-4 py-3 font-mono text-mono-sm text-on-surface tabular-nums">418</td>
                    <td className="px-4 py-3">
                      <button type="button" role="switch" aria-checked="true" data-setting="Log Admin Access" className="waf-toggle w-10 h-5 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end">
                        <span className="w-4 h-4 rounded-full bg-on-primary"></span>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" aria-label="Delete rule" className="delete-rule-btn text-on-surface-variant hover:text-on-warning"><span className="material-symbols-outlined text-[17px]">delete</span></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          
          <div id="panel-managed" className="waf-panel hidden grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
            <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-title text-title-sm text-on-surface">EdgeX OWASP Core Ruleset v4.2</h3>
                <p className="font-body text-body-sm text-on-surface-variant">Blocks SQL injection, XSS, RCE, and path traversal payloads at the edge.</p>
              </div>
              <button type="button" role="switch" aria-checked="true" data-setting="OWASP Core Ruleset" className="waf-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                <span className="w-5 h-5 rounded-full bg-on-primary"></span>
              </button>
            </article>

            <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-title text-title-sm text-on-surface">Bot Fight & Scraper Defense</h3>
                <p className="font-body text-body-sm text-on-surface-variant">Challenges headless browsers and automated credential stuffing tools.</p>
              </div>
              <button type="button" role="switch" aria-checked="true" data-setting="Bot Fight Mode" className="waf-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                <span className="w-5 h-5 rounded-full bg-on-primary"></span>
              </button>
            </article>

            <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-title text-title-sm text-on-surface">Leaked Credentials Check</h3>
                <p className="font-body text-body-sm text-on-surface-variant">Flags login attempts using known breached username/password pairs.</p>
              </div>
              <button type="button" role="switch" aria-checked="true" data-setting="Leaked Credentials Check" className="waf-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                <span className="w-5 h-5 rounded-full bg-on-primary"></span>
              </button>
            </article>

            <article className="rounded-lg bg-surface-container border border-outline-variant p-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-title text-title-sm text-on-surface">API Schema Validation</h3>
                <p className="font-body text-body-sm text-on-surface-variant">Rejects malformed JSON payloads on api.acme.io/v2/* endpoints.</p>
              </div>
              <button type="button" role="switch" aria-checked="false" data-setting="API Schema Validation" className="waf-toggle w-11 h-6 rounded-full bg-surface-container-highest border border-outline-variant p-0.5 transition-colors duration-state-change flex items-center justify-start shrink-0">
                <span className="w-5 h-5 rounded-full bg-on-primary"></span>
              </button>
            </article>
          </div>

          
          <div id="panel-ratelimit" className="waf-panel hidden rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-3">
            <div className="divide-y divide-outline-variant">
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">POST /v2/auth/login</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Threshold: 20 req / 1 min per IP · Action: Block for 15m</div>
                </div>
                <button type="button" role="switch" aria-checked="true" data-setting="Login Rate Limit" className="waf-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                  <span className="w-5 h-5 rounded-full bg-on-primary"></span>
                </button>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">POST /v2/checkout/*</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Threshold: 60 req / 1 min per IP · Action: Managed Challenge</div>
                </div>
                <button type="button" role="switch" aria-checked="true" data-setting="Checkout Rate Limit" className="waf-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                  <span className="w-5 h-5 rounded-full bg-on-primary"></span>
                </button>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">GET /api/search</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Threshold: 120 req / 1 min per IP · Action: 429 Too Many Requests</div>
                </div>
                <button type="button" role="switch" aria-checked="true" data-setting="Search Rate Limit" className="waf-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0">
                  <span className="w-5 h-5 rounded-full bg-on-primary"></span>
                </button>
              </div>
            </div>
          </div>

          
          <div id="panel-events" className="waf-panel hidden rounded-lg bg-surface-container border border-outline-variant p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-variant">Click any security event to inspect Ray ID, headers & mitigation actions</span>
              <span className="font-mono text-mono-sm text-on-success flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>
                <span>Live Stream</span>
              </span>
            </div>
            <div className="divide-y divide-outline-variant">
              <button type="button" className="sec-event-row w-full text-left py-3 px-2 -mx-2 rounded hover:bg-surface-container-high/60 transition-colors duration-state-change flex flex-wrap items-center justify-between gap-2" data-ray="8a4f9c2d1e7b031a" data-ip="118.92.18.204" data-asn="AS4589 · VNPT Corp" data-country="VN (Vietnam)" data-pop="SIN (Singapore)" data-score="84" data-rule="Block WordPress & PHP Probes" data-expr="(http.request.uri.path contains &#34;wp-login&#34;) or (ends_with &#34;.php&#34;)" data-action="Blocked" data-time="4m ago · 23:37:14 UTC" data-method="GET" data-host="acme-platform.io" data-path="/wp-login.php?action=register" data-ua="python-requests/2.31.0">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">118.92.18.204 · SIN (AS4589)</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Rule: Block WordPress & PHP Probes · GET /wp-login.php</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-warning text-on-warning font-label text-label-sm">Blocked · 4m ago</span>
                  <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">chevron_right</span>
                </div>
              </button>

              <button type="button" className="sec-event-row w-full text-left py-3 px-2 -mx-2 rounded hover:bg-surface-container-high/60 transition-colors duration-state-change flex flex-wrap items-center justify-between gap-2" data-ray="8a4f9b104c2a8891" data-ip="194.26.135.11" data-asn="AS202425 · DataCamp" data-country="DE (Germany)" data-pop="FRA (Frankfurt)" data-score="92" data-rule="OWASP SQLi #942100" data-expr="owasp.sqli_score ge 5" data-action="Blocked" data-time="11m ago · 23:30:02 UTC" data-method="POST" data-host="api.acme.io" data-path="/v2/products/search?q=1%27+OR+1%3D1--" data-ua="curl/8.4.0">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">194.26.135.11 · FRA (AS202425)</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Rule: OWASP SQLi #942100 · POST /v2/products/search</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-warning text-on-warning font-label text-label-sm">Blocked · 11m ago</span>
                  <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">chevron_right</span>
                </div>
              </button>

              <button type="button" className="sec-event-row w-full text-left py-3 px-2 -mx-2 rounded hover:bg-surface-container-high/60 transition-colors duration-state-change flex flex-wrap items-center justify-between gap-2" data-ray="8a4f998e7b1102fa" data-ip="45.142.212.61" data-asn="AS49870 · Alsycon" data-country="NL (Netherlands)" data-pop="AMS (Amsterdam)" data-score="68" data-rule="Challenge High-Risk ASNs on Checkout" data-expr="(http.request.uri.path starts_with &#34;/v2/checkout&#34;) and (cf.threat_score gt 25)" data-action="Challenged" data-time="19m ago · 23:22:41 UTC" data-method="POST" data-host="api.acme.io" data-path="/v2/checkout/session" data-ua="Mozilla/5.0 (HeadlessChrome/121.0)">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">45.142.212.61 · AMS (AS49870)</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Rule: Challenge High-Risk ASNs on Checkout · POST /v2/checkout/session</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-surface-container-highest text-accent font-label text-label-sm">Challenged · 19m ago</span>
                  <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">chevron_right</span>
                </div>
              </button>

              <button type="button" className="sec-event-row w-full text-left py-3 px-2 -mx-2 rounded hover:bg-surface-container-high/60 transition-colors duration-state-change flex flex-wrap items-center justify-between gap-2" data-ray="8a4f9801d4e2991c" data-ip="103.85.24.19" data-asn="AS13335 · EdgeProxy" data-country="IN (India)" data-pop="BOM (Mumbai)" data-score="41" data-rule="Login Rate Limit (20 req/min)" data-expr="rate(http.request.uri.path eq &#34;/v2/auth/login&#34;) gt 20/1m" data-action="Rate Limited" data-time="27m ago · 23:14:09 UTC" data-method="POST" data-host="api.acme.io" data-path="/v2/auth/login" data-ua="Go-http-client/2.0">
                <div>
                  <div className="font-mono text-mono-sm text-on-surface">103.85.24.19 · BOM (AS13335)</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Rule: Login Rate Limit · POST /v2/auth/login (429)</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-warning font-label text-label-sm">429 Limited · 27m ago</span>
                  <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">chevron_right</span>
                </div>
              </button>
            </div>
          </div>
        </section>

      </main>
    </div>
  </div>

  
  <div id="event-inspector-backdrop" className="hidden fixed inset-0 z-50 bg-surface/75 flex justify-end">
    <aside id="event-inspector-drawer" aria-label="Security Event Inspector" className="w-full max-w-md bg-surface-container border-l border-outline-variant p-5 flex flex-col justify-between gap-5">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
          <div>
            <span className="font-label text-label-sm text-on-surface-variant">Security Event Inspector</span>
            <h2 id="insp-ray" className="font-mono text-title-sm text-on-surface mt-0.5">Ray ID: 8a4f9c2d1e7b031a</h2>
          </div>
          <button id="close-event-inspector" type="button" aria-label="Close inspector" className="w-8 h-8 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span id="insp-action-badge" className="px-2.5 py-1 rounded bg-warning text-on-warning font-label text-label-sm">Blocked</span>
          <span id="insp-time" className="font-mono text-mono-sm text-on-surface-variant">4m ago · 23:37:14 UTC</span>
        </div>

        <div className="rounded-lg bg-surface-container-low border border-outline-variant p-3 grid grid-cols-2 gap-3">
          <div>
            <div className="font-label text-label-sm text-on-surface-variant">Client IP</div>
            <div id="insp-ip" className="font-mono text-mono-sm text-on-surface mt-0.5">118.92.18.204</div>
          </div>
          <div>
            <div className="font-label text-label-sm text-on-surface-variant">Edge PoP</div>
            <div id="insp-pop" className="font-mono text-mono-sm text-on-surface mt-0.5">SIN (Singapore)</div>
          </div>
          <div>
            <div className="font-label text-label-sm text-on-surface-variant">ASN</div>
            <div id="insp-asn" className="font-mono text-mono-sm text-on-surface mt-0.5">AS4589 · VNPT Corp</div>
          </div>
          <div>
            <div className="font-label text-label-sm text-on-surface-variant">Threat Score</div>
            <div id="insp-score" className="font-mono text-mono-sm text-on-warning mt-0.5">84 / 100</div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">Matched Rule</span>
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-3 flex flex-col gap-1">
            <div id="insp-rule" className="font-title text-title-sm text-on-surface">Block WordPress & PHP Probes</div>
            <div id="insp-expr" className="font-mono text-mono-sm text-on-surface-variant break-all">(http.request.uri.path contains &#34;wp-login&#34;) or (ends_with &#34;.php&#34;)</div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">HTTP Request Telemetry</span>
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-3 flex flex-col gap-1.5 font-mono text-mono-sm">
            <div><span className="text-accent" id="insp-method">GET</span> <span className="text-on-surface" id="insp-host">acme-platform.io</span></div>
            <div id="insp-path" className="text-on-surface-variant break-all">/wp-login.php?action=register</div>
            <div className="pt-1.5 border-t border-outline-variant text-on-surface-variant">UA: <span id="insp-ua" className="text-on-surface">python-requests/2.31.0</span></div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-outline-variant">
        <button id="insp-allow-ip" type="button" className="flex-1 px-3 py-2 rounded bg-surface-container-high border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container-highest">Allowlist IP</button>
        <button id="insp-block-asn" type="button" className="flex-1 px-3 py-2 rounded bg-warning text-on-warning border border-warning-solid/30 font-label text-label-md hover:opacity-90">Block ASN</button>
        <button id="insp-copy-ray" type="button" className="w-full px-3 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90">Copy Ray ID</button>
      </div>
    </aside>
  </div>

  
  <div id="create-rule-modal" className="hidden fixed inset-0 z-50 flex items-center justify-center bg-surface/80 p-4">
    <div className="w-full max-w-xl rounded-lg bg-surface-container border border-outline-variant p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-title text-title-md text-on-surface">Custom WAF Rule Builder</h2>
          <p className="font-body text-body-sm text-on-surface-variant">Compose conditions visually or edit the wirefilter expression directly.</p>
        </div>
        <button id="close-rule-modal" type="button" aria-label="Close modal" className="text-on-surface-variant hover:text-on-surface">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
        </button>
      </div>
      <form id="create-rule-form" className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">Rule Name</span>
          <input id="new-rule-name" type="text" required placeholder="Block Scrapers on /pricing" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        </label>

        <div className="rounded-lg bg-surface-container-low border border-outline-variant p-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface">Condition Builder</span>
            <div className="flex items-center gap-1.5">
              <span className="font-label text-label-sm text-on-surface-variant">Match:</span>
              <select id="builder-combinator" aria-label="Condition combinator" className="px-2 py-1 rounded bg-surface-container border border-outline-variant font-label text-label-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <option value="and">ALL (AND)</option>
                <option value="or">ANY (OR)</option>
              </select>
            </div>
          </div>

          <div id="builder-rows" className="flex flex-col gap-2">
            <div className="builder-row grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
              <select className="builder-field sm:col-span-5 px-2.5 py-1.5 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <option value="http.request.uri.path">http.request.uri.path</option>
                <option value="http.host">http.host</option>
                <option value="ip.src.country">ip.src.country</option>
                <option value="cf.threat_score">cf.threat_score</option>
                <option value="cf.bot_score">cf.bot_score</option>
                <option value="http.user_agent">http.user_agent</option>
              </select>
              <select className="builder-op sm:col-span-3 px-2 py-1.5 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <option value="eq">equals</option>
                <option value="contains">contains</option>
                <option value="starts_with">starts_with</option>
                <option value="gt">greater than</option>
                <option value="lt">less than</option>
              </select>
              <input type="text" defaultValue="/pricing" placeholder="Value" className="builder-val sm:col-span-3 px-2.5 py-1.5 rounded bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
              <button type="button" aria-label="Remove condition" className="remove-cond-btn sm:col-span-1 text-on-surface-variant hover:text-on-warning flex items-center justify-center">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">delete</span>
              </button>
            </div>
          </div>

          <button id="add-condition-btn" type="button" className="self-start inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container border border-outline-variant font-label text-label-sm text-accent hover:bg-surface-container-high">
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">add</span>
            <span>Add Condition</span>
          </button>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">Expression Preview</span>
          <input id="new-rule-expr" type="text" required defaultValue="(http.request.uri.path eq &#34;/pricing&#34;)" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">Action</span>
          <select id="new-rule-action" className="px-3 py-2 rounded bg-surface-container-low border border-outline-variant font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <option value="Block">Block</option>
            <option value="Challenge">Managed Challenge</option>
            <option value="Log">Log</option>
          </select>
        </label>
        <div className="flex justify-end gap-2 pt-2">
          <button id="cancel-rule-modal" type="button" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant font-label text-label-md text-on-surface">Cancel</button>
          <button type="submit" className="px-4 py-1.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90">Deploy Rule</button>
        </div>
      </form>
    </div>
  </div>

  
  <div id="global-search-modal" className="hidden fixed inset-0 z-50 flex items-start justify-center pt-20 bg-surface/80 p-4">
    <div className="w-full max-w-lg rounded-lg bg-surface-container border border-outline-variant overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-outline-variant">
        <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">search</span>
        <input id="global-search-input" type="text" placeholder="Search WAF rules, OWASP IDs, blocked IPs..." className="w-full bg-transparent border-0 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded" />
        <kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant">ESC</kbd>
      </div>
      <div className="p-2 flex flex-col gap-1">
        <button type="button" className="search-jump w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between">
          <span className="font-body text-body-sm text-on-surface">Block WordPress & PHP Probes</span>
          <span className="font-label text-label-sm text-on-warning">14,820 hits</span>
        </button>
        <button type="button" className="search-jump w-full text-left px-3 py-2 rounded hover:bg-surface-container-high flex items-center justify-between">
          <span className="font-body text-body-sm text-on-surface">OWASP Core Ruleset v4.2</span>
          <span className="font-label text-label-sm text-on-success">Enabled</span>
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
