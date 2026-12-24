import { NavLink, Outlet } from "react-router-dom";
import {
  BarChart3, Bell, Calendar, ChevronDown, ChevronRight, CircleHelp, Globe,
  History, LayoutGrid, List, Plus, Search, Server, Settings, Shield, Zap,
} from "lucide-react";

// App shell matched to the B "Edge Command" reference the user picked:
// logo + PRO, workspace switcher, 9 nav items, usage card, user row;
// topbar with breadcrumb, Production pill, centre search, Deploy button.
const NAV = [
  { to: "/", label: "Overview", icon: LayoutGrid, chevron: false },
  { to: "/nodes", label: "Edge Network", icon: Globe, chevron: false },
  { to: "/cache", label: "Cache Rules", icon: Zap, chevron: false },
  { to: "/origins", label: "Origins", icon: Server, chevron: true },
  { to: "/ssl", label: "SSL / TLS", icon: Shield, chevron: true },
  { to: "/analytics", label: "Analytics", icon: BarChart3, chevron: true },
  { to: "/logs", label: "Log Explorer", icon: List, chevron: false },
  { to: "/waf", label: "WAF & Security", icon: Shield, chevron: true },
  { to: "/settings", label: "Settings", icon: Settings, chevron: true },
];

export default function Layout() {
  return (
    <div className="dark flex min-h-screen bg-[var(--bg)]">
      <aside className="sticky top-0 hidden h-screen w-[268px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--sidebar)] lg:flex">
        <div className="flex h-[64px] items-center gap-2 border-b border-[var(--border)] px-4">
          <svg width="26" height="24" viewBox="0 0 26 24" aria-hidden>
            <path d="M13 1 L25 22 L18.5 22 L13 11.5 L7.5 22 L1 22 Z" fill="var(--orange)" />
            <path d="M13 11.5 L18.5 22 L7.5 22 Z" fill="#0b0e13" opacity="0.35" />
          </svg>
          <span className="text-[24px] font-semibold leading-none tracking-tight">
            edge<span className="text-[var(--orange)]">x</span>
          </span>
          <ChevronDown size={14} className="text-[var(--faint)]" aria-hidden />
          <span className="ml-1 rounded-[4px] bg-[var(--panel-3)] px-1.5 py-[3px] text-[10px] font-semibold tracking-wider text-[var(--muted)]">PRO</span>
        </div>

        <button type="button" className="mx-[14px] mt-[16px] flex h-[48px] items-center gap-2.5 rounded-[9px] border border-[var(--border)] bg-[var(--panel)] px-3 text-left text-[15px]">
          <Globe size={17} className="text-[var(--muted)]" aria-hidden />
          <span className="font-medium">acme-platform</span>
          <span className="ml-auto h-2 w-2 rounded-full bg-[var(--emerald-bright)]" aria-hidden />
          <ChevronDown size={15} className="text-[var(--faint)]" aria-hidden />
        </button>

        <nav className="mt-[20px] flex flex-col gap-[4px] px-[10px]" aria-label="Primary">
          {NAV.map(({ to, label, icon: Icon, chevron }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `relative flex h-[44px] items-center gap-3 rounded-[9px] px-3 text-[15.5px] transition-colors ${
                  isActive
                    ? "bg-[var(--panel-2)] font-medium text-[var(--orange-soft)] before:absolute before:left-[-10px] before:top-1/2 before:h-[26px] before:w-[3px] before:-translate-y-1/2 before:rounded-r before:bg-[var(--orange)]"
                    : "text-[#c3cad4] hover:bg-[var(--panel)] hover:text-[var(--text)]"
                }`
              }
            >
              <Icon size={18} strokeWidth={1.8} aria-hidden />
              {label}
              {chevron && <ChevronRight size={15} className="ml-auto text-[var(--faint)]" aria-hidden />}
            </NavLink>
          ))}
        </nav>

        <div className="mx-[14px] mb-[14px] mt-auto rounded-[13px] border border-[var(--border)] bg-[var(--panel)] p-[16px]">
          <p className="text-[14px] font-medium">Usage this month</p>
          <div className="mt-2.5 h-[5px] overflow-hidden rounded-full bg-[var(--panel-3)]" aria-hidden>
            <div className="h-full w-[68%] rounded-full bg-[var(--orange)]" />
          </div>
          <p className="mt-2 text-[12.5px] text-[var(--muted)]">312 GB / 1 TB</p>
          <p className="flex items-center text-[12.5px] text-[var(--muted)]">
            68% of Pro quota <span className="ml-1">→</span>
            <ChevronRight size={14} className="ml-auto text-[var(--faint)]" aria-hidden />
          </p>
        </div>

        <div className="flex items-center gap-3 border-t border-[var(--border)] px-4 py-[14px]">
          <span className="grid h-[38px] w-[38px] place-items-center rounded-full border border-[var(--orange)] bg-[#2a1a0e] text-[13px] font-semibold text-[var(--orange-soft)]" aria-hidden>RS</span>
          <span className="leading-tight">
            <span className="block text-[14.5px] font-medium">Rishabh Sharma</span>
            <span className="block text-[12px] text-[var(--muted)]">rishabh@edgex.dev</span>
          </span>
          <span className="ml-auto tracking-widest text-[var(--faint)]" aria-hidden>···</span>
        </div>
        <p className="px-4 pb-3 text-[11px] text-[var(--faint)]">v2.4.1</p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-[64px] flex-nowrap items-center gap-2 whitespace-nowrap border-b border-[var(--border)] bg-[var(--bg)] px-3 sm:gap-3 sm:px-[18px]">
          <span className="text-[15px]">
            <span className="font-medium">Overview</span>
            <span className="mx-2 hidden text-[var(--faint)] sm:inline">/</span>
            <span className="hidden text-[#c3cad4] sm:inline">All Zones</span>
            <ChevronDown size={14} className="ml-1 inline text-[var(--faint)]" aria-hidden />
          </span>
          <button type="button" className="ml-2 hidden shrink-0 items-center gap-2 rounded-[9px] border border-[var(--border)] bg-[var(--panel)] px-3.5 py-[8px] text-[13.5px] md:flex">
            <span className="h-2 w-2 rounded-full bg-[var(--emerald-bright)]" aria-hidden />
            Production
            <ChevronDown size={14} className="text-[var(--faint)]" aria-hidden />
          </button>

          <button type="button" aria-label="Search" className="ml-auto grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[9px] border border-[var(--border)] bg-[var(--panel)] text-[var(--muted)] xl:hidden"><Search size={16} aria-hidden /></button>
          <label className="mx-auto hidden w-full max-w-[500px] min-w-0 flex-1 items-center gap-2.5 rounded-[9px] border border-[var(--border)] bg-[var(--panel)] px-3.5 py-[10px] text-[14px] text-[var(--muted)] xl:flex">
            <Search size={16} aria-hidden />
            <input className="w-full bg-transparent outline-none placeholder:text-[var(--faint)]" placeholder="Search domains, nodes, rules…" aria-label="Search domains" />
            <kbd className="mono rounded bg-[var(--panel-3)] px-1.5 py-0.5 text-[11px] text-[var(--muted)]">⌘K</kbd>
          </label>

          <div className="flex shrink-0 items-center gap-3 xl:gap-4">
            <button type="button" className="hidden items-center gap-2 rounded-[9px] border border-[var(--border)] bg-[var(--panel)] px-3.5 py-[9px] text-[13.5px] 2xl:flex">
              <Calendar size={15} className="text-[var(--muted)]" aria-hidden /> Last 24 hours
              <ChevronDown size={14} className="text-[var(--faint)]" aria-hidden />
            </button>
            <button type="button" aria-label="History" className="hidden text-[var(--muted)] hover:text-[var(--text)] xl:block"><History size={18} aria-hidden /></button>
            <button type="button" aria-label="Notifications" className="relative text-[var(--muted)] hover:text-[var(--text)]">
              <Bell size={18} aria-hidden />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--orange)]" aria-hidden />
            </button>
            <button type="button" aria-label="Help" className="hidden text-[var(--muted)] hover:text-[var(--text)] sm:block"><CircleHelp size={18} aria-hidden /></button>
            <button type="button" className="flex items-center gap-1.5 rounded-[9px] bg-[#8a4a16] px-4 py-[10px] text-[14px] font-semibold text-[#ffd9b8] hover:bg-[#9c551c]">
              <Plus size={16} aria-hidden /> Deploy
            </button>
            <span className="grid h-[36px] w-[36px] place-items-center rounded-full bg-gradient-to-br from-[#3b4a63] to-[#1c2431] text-[12px] font-semibold" aria-hidden>RS</span>
          </div>
        </header>
        <main className="min-w-0 flex-1 p-3 pt-3 sm:p-[18px] sm:pt-[13px] sm:pb-[12px]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
