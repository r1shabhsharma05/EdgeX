import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { initSettingsProfile } from './interactions';
import { getSettingsProfile } from '../../services/api';
import { useUiStore } from '../../store/ui';

// Settings & Profile screen: supplied zip design exact, React stack me convert.
function Sidebar() {
  return (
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
          <a href="/waf/" className="flex items-center gap-2.5 px-2.5 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">shield</span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">WAF &amp; Security</span>
          </a>
          <a href="/settings/" aria-current="page" className="flex items-center gap-2.5 px-2.5 py-2 rounded bg-nav-active text-on-nav-active border border-accent/20">
            <span className="material-symbols-outlined text-[17px] text-accent" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">settings</span>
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
  );
}

export default function SettingsProfile() {
  const started = useRef(false);
  const setScreen = useUiStore((state) => state.setScreen);
  const { data } = useQuery({ queryKey: ['settings-profile'], queryFn: getSettingsProfile });
  useEffect(() => {
    document.title = 'EdgeX — Profile & Account Settings';
    document.body.className = 'bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary';
    setScreen('settings');
    if (!data || started.current) return;
    started.current = true;
    initSettingsProfile();
  }, [data, setScreen]);
  return (
    <>

  <div className="min-h-[1024px] w-full flex bg-surface" data-stitch-vh="min-h-[1024px]===min-h-screen">

    
    <Sidebar />

    
    <div className="flex-1 min-w-0 flex flex-col">
      
      <header className="h-14 px-gutter-lg bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-4 relative z-30">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 relative">
            <span data-design-text-token="title-sm" className="font-title text-title-sm text-on-surface">Settings</span>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">/</span>
            <button id="zone-dropdown-btn" type="button" aria-expanded="false" className="inline-flex items-center gap-1 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
              <span id="zone-dropdown-label" data-design-text-token="title-sm" className="font-title text-title-sm">Profile &amp; Account</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">keyboard_arrow_down</span>
            </button>
            <div id="zone-dropdown-menu" hidden className="absolute left-0 top-9 w-52 rounded-lg bg-surface-container-high border border-outline-variant py-1 z-40">
              <button type="button" className="zone-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest text-on-surface transition-colors duration-state-change" data-zone="Profile &amp; Account"><span data-design-text-token="label-md" className="font-label text-label-md">Profile &amp; Account</span></button>
              <button type="button" className="zone-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors duration-state-change" data-zone="Security &amp; Tokens"><span data-design-text-token="label-md" className="font-label text-label-md">Security &amp; Tokens</span></button>
              <button type="button" className="zone-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors duration-state-change" data-zone="Billing &amp; Quota"><span data-design-text-token="label-md" className="font-label text-label-md">Billing &amp; Quota</span></button>
            </div>
          </div>

          <div className="relative">
            <button id="env-dropdown-btn" type="button" aria-expanded="false" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change">
              <span id="env-dot" className="w-2 h-2 rounded-full bg-success-solid"></span>
              <span id="env-dropdown-label" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Production</span>
              <span className="material-symbols-outlined text-[14px] text-on-surface-variant" aria-hidden="true">keyboard_arrow_down</span>
            </button>
            <div id="env-dropdown-menu" hidden className="absolute left-0 top-9 w-40 rounded-lg bg-surface-container-high border border-outline-variant py-1 z-40">
              <button type="button" className="env-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest flex items-center gap-2 text-on-surface transition-colors duration-state-change" data-env="Production" data-dot="bg-success-solid"><span className="w-2 h-2 rounded-full bg-success-solid"></span><span data-design-text-token="label-md" className="font-label text-label-md">Production</span></button>
              <button type="button" className="env-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change" data-env="Staging" data-dot="bg-warning-solid"><span className="w-2 h-2 rounded-full bg-warning-solid"></span><span data-design-text-token="label-md" className="font-label text-label-md">Staging</span></button>
              <button type="button" className="env-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change" data-env="Development" data-dot="bg-accent"><span className="w-2 h-2 rounded-full bg-accent"></span><span data-design-text-token="label-md" className="font-label text-label-md">Development</span></button>
            </div>
          </div>
        </div>

        
        <div className="flex-1 max-w-md">
          <button id="global-search-trigger" type="button" className="w-full flex items-center justify-between px-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors duration-state-change">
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
            <div id="global-time-menu" hidden className="absolute right-0 top-10 w-44 rounded-lg bg-surface-container-high border border-outline-variant py-1 z-40">
              <button type="button" className="time-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors duration-state-change" data-time="Last 1 hour"><span data-design-text-token="label-md" className="font-label text-label-md">Last 1 hour</span></button>
              <button type="button" className="time-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest text-on-surface transition-colors duration-state-change" data-time="Last 24 hours"><span data-design-text-token="label-md" className="font-label text-label-md">Last 24 hours</span></button>
              <button type="button" className="time-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors duration-state-change" data-time="Last 7 days"><span data-design-text-token="label-md" className="font-label text-label-md">Last 7 days</span></button>
              <button type="button" className="time-option w-full text-left px-3 py-1.5 hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors duration-state-change" data-time="Last 30 days"><span data-design-text-token="label-md" className="font-label text-label-md">Last 30 days</span></button>
            </div>
          </div>

          <button id="refresh-btn" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Refresh telemetry" className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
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

          <button id="profile-btn" type="button" aria-label="Account profile" className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center ml-1 hover:border-accent/50 transition-colors duration-state-change">
            <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface">RS</span>
          </button>
        </div>
      </header>

      
      <main className="p-gutter-lg flex flex-col gap-gutter-md">

        
        <section aria-label="User identity summary" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 rounded-full bg-nav-active border border-accent/40 flex items-center justify-center shrink-0">
              <span data-design-text-token="headline-lg" className="font-headline text-headline-lg text-accent">RS</span>
            </div>
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">Rishabh Sharma</h1>
                <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-success text-on-success">
                  <span className="w-1.5 h-1.5 rounded-full bg-success-solid"></span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">Verified Owner</span>
                </span>
                <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant border border-outline-variant">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">PRO PLAN</span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">rishabh@acme.io</span>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">·</span>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Principal Edge Engineer</span>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">·</span>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">acme-platform</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span id="save-toast" hidden data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-success text-on-success">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm">Changes saved</span>
            </span>
            <button type="button" id="reset-profile-btn" className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
              <span data-design-text-token="label-md" className="font-label text-label-md">Discard</span>
            </button>
            <button type="button" id="save-profile-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-primary text-on-primary border border-accent/40 hover:bg-primary/90 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">save</span>
              <span data-design-text-token="label-md" className="font-label text-label-md">Save Changes</span>
            </button>
          </div>
        </section>

        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">

          
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">

            
            <section aria-labelledby="profile-details-heading" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-4">
              <header className="flex items-center justify-between pb-3 border-b border-outline-variant">
                <div>
                  <h2 id="profile-details-heading" data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Profile Details</h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Personal identity and default EdgeX console preferences</p>
                </div>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">person</span>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Full Name</span>
                  <input id="input-fullname" type="text" defaultValue="Rishabh Sharma" className="w-full px-3 py-2 rounded bg-surface-container-low border border-outline-variant text-on-surface font-body text-body-md focus:border-accent focus:ring-0" />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Work Email</span>
                  <input id="input-email" type="email" defaultValue="rishabh@acme.io" className="w-full px-3 py-2 rounded bg-surface-container-low border border-outline-variant text-on-surface font-body text-body-md focus:border-accent focus:ring-0" />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Role / Title</span>
                  <input id="input-role" type="text" defaultValue="Principal Edge Engineer" className="w-full px-3 py-2 rounded bg-surface-container-low border border-outline-variant text-on-surface font-body text-body-md focus:border-accent focus:ring-0" />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Timezone</span>
                  <select id="input-timezone" defaultValue="UTC+05:30 · Asia/Kolkata (IST)" className="w-full px-3 py-2 rounded bg-surface-container-low border border-outline-variant text-on-surface font-body text-body-md focus:border-accent focus:ring-0">
                    <option>UTC+05:30 · Asia/Kolkata (IST)</option>
                    <option>UTC+00:00 · Europe/London (GMT)</option>
                    <option>UTC-05:00 · America/New_York (EST)</option>
                    <option>UTC-08:00 · America/Los_Angeles (PST)</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 md:col-span-2">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Default Zone &amp; Telemetry View</span>
                  <select id="input-zone" defaultValue="All Zones · Production (142 PoPs)" className="w-full px-3 py-2 rounded bg-surface-container-low border border-outline-variant text-on-surface font-body text-body-md focus:border-accent focus:ring-0">
                    <option>All Zones · Production (142 PoPs)</option>
                    <option>India · ap-south-1 (Mumbai)</option>
                    <option>Europe · eu-central-1 (Frankfurt)</option>
                    <option>USA · us-east-1 (Virginia)</option>
                  </select>
                </label>
              </div>
            </section>

            
            <section aria-labelledby="security-heading" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-4">
              <header className="flex items-center justify-between pb-3 border-b border-outline-variant">
                <div>
                  <h2 id="security-heading" data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Security &amp; Authentication</h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Two-factor protection, active sessions, and CLI access tokens</p>
                </div>
                <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">2FA Enabled</span>
                </span>
              </header>

              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-on-success" aria-hidden="true">security</span>
                    <div className="min-w-0">
                      <p data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Hardware Key + TOTP</p>
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant truncate">YubiKey 5C · Last verified 2h ago</p>
                    </div>
                  </div>
                  <button type="button" className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change shrink-0">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Manage</span>
                  </button>
                </div>

                <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">key</span>
                    <div className="min-w-0">
                      <p data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Account Password</p>
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant truncate">Updated 42 days ago</p>
                    </div>
                  </div>
                  <button type="button" className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change shrink-0">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Rotate</span>
                  </button>
                </div>
              </div>

              
              <div className="p-3 rounded bg-surface-container-low border border-outline-variant flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Production Deploy Token</span>
                    <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">edgex_live_••••••••94a2</span>
                  </div>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Scopes: zones:write, cache:purge · Last used 12m ago</span>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" id="copy-token-btn" className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">content_copy</span>
                    <span id="copy-token-label" data-design-text-token="label-sm" className="font-label text-label-sm">Copy</span>
                  </button>
                  <button type="button" className="px-2.5 py-1 rounded bg-warning text-on-warning hover:opacity-90 transition-opacity duration-state-change">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm">Revoke</span>
                  </button>
                </div>
              </div>

              
              <div className="flex flex-col gap-2">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-variant">Active Sessions (2)</span>
                <div className="divide-y divide-outline-variant rounded bg-surface-container-low border border-outline-variant">
                  <div className="px-3 py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[16px] text-on-success" aria-hidden="true">laptop_mac</span>
                      <div>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">Chrome on macOS · Mumbai, IN</p>
                        <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">103.21.148.42 · Current session</p>
                      </div>
                    </div>
                    <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-success">Active now</span>
                  </div>
                  <div className="px-3 py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">terminal</span>
                      <div>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">EdgeX CLI v2.4.1 · Frankfurt, DE</p>
                        <p data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface-variant">18.194.22.109 · 3 hours ago</p>
                      </div>
                    </div>
                    <button type="button" className="text-on-surface-variant hover:text-on-warning transition-colors duration-state-change">
                      <span data-design-text-token="label-sm" className="font-label text-label-sm">Sign out</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">

            
            <section aria-labelledby="notifications-heading" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-4">
              <header className="flex items-center justify-between pb-3 border-b border-outline-variant">
                <div>
                  <h2 id="notifications-heading" data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Alert &amp; Digest Preferences</h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Choose which edge telemetry events notify you</p>
                </div>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">notifications_active</span>
              </header>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Degraded Node &amp; High CPU</p>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Alert when any PoP exceeds 75% CPU load</p>
                  </div>
                  <button type="button" role="switch" aria-checked="true" aria-label="Toggle degraded node alerts" className="pref-switch w-10 h-5 rounded-full bg-accent p-0.5 flex items-center justify-end transition-colors duration-state-change shrink-0">
                    <span className="w-4 h-4 rounded-full bg-on-primary"></span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Cache HIT Ratio Drop</p>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Notify if global cache hit rate falls below 90%</p>
                  </div>
                  <button type="button" role="switch" aria-checked="true" aria-label="Toggle cache hit drop alerts" className="pref-switch w-10 h-5 rounded-full bg-accent p-0.5 flex items-center justify-end transition-colors duration-state-change shrink-0">
                    <span className="w-4 h-4 rounded-full bg-on-primary"></span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">SSL / TLS Certificate Expiry</p>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Warn 14 days before edge certificate renewal</p>
                  </div>
                  <button type="button" role="switch" aria-checked="true" aria-label="Toggle SSL expiry alerts" className="pref-switch w-10 h-5 rounded-full bg-accent p-0.5 flex items-center justify-end transition-colors duration-state-change shrink-0">
                    <span className="w-4 h-4 rounded-full bg-on-primary"></span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Weekly Traffic Digest</p>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Email summary every Monday at 09:00 IST</p>
                  </div>
                  <button type="button" role="switch" aria-checked="false" aria-label="Toggle weekly traffic digest" className="pref-switch w-10 h-5 rounded-full bg-surface-container-highest border border-outline-variant p-0.5 flex items-center justify-start transition-colors duration-state-change shrink-0">
                    <span className="w-4 h-4 rounded-full bg-on-surface-variant"></span>
                  </button>
                </div>
              </div>
            </section>

            
            <section aria-labelledby="plan-heading" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-3">
              <header className="flex items-center justify-between">
                <div>
                  <h2 id="plan-heading" data-design-text-token="title-md" className="font-title text-title-md text-on-surface">Plan &amp; Monthly Quota</h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">acme-platform · Renews Jan 01, 2027</p>
                </div>
                <span data-design-text-token="title-md" className="font-title text-title-md text-on-surface tabular-nums">$<span className="count-up" data-target="49" data-decimals="0" data-suffix="">0</span>/mo</span>
              </header>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Edge Bandwidth</span>
                  <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-on-surface tabular-nums"><span className="count-up" data-target="312" data-decimals="0" data-suffix="">0</span> GB / 1 TB (<span className="count-up" data-target="68" data-decimals="0" data-suffix="%">0%</span>)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div className="h-full w-[68%] rounded-full bg-accent bar-fill-animate"></div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant"><span className="count-up" data-target="142" data-decimals="0" data-suffix="">0</span> global PoPs · Anycast enabled</span>
                <button type="button" className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">Manage Billing</span>
                </button>
              </div>
            </section>

            
            <section aria-labelledby="danger-heading" className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-3">
              <header>
                <h2 id="danger-heading" data-design-text-token="title-sm" className="font-title text-title-sm text-on-warning">Danger Zone</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Irreversible workspace ownership and account actions</p>
              </header>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant">
                <div>
                  <p data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Transfer Workspace</p>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Move acme-platform to another admin</p>
                </div>
                <button type="button" className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">Transfer</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant">
                <div>
                  <p data-design-text-token="label-md" className="font-label text-label-md text-on-surface">Delete Account</p>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-variant">Permanently remove Rishabh Sharma</p>
                </div>
                <button type="button" className="px-2.5 py-1 rounded bg-warning text-on-warning hover:opacity-90 transition-opacity duration-state-change">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">Delete Account</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  </div>

  
    </>
  );
}
