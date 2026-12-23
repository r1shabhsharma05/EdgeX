import { NavLink, Outlet } from "react-router-dom";
import {
  Activity, BarChart3, Bell, Calendar, ChevronDown, ChevronRight, ChevronsLeft,
  CircleHelp, Database, Globe, Layers, LayoutDashboard, List, Plus,
  RefreshCw, Route, Search, Server, Settings, Shield,
} from "lucide-react";

// App shell matched to the picked references: A Graphite Ops chrome
// (workspace, zones, status card, time range, purge/deploy actions)
// with B Edge Command accents (orange logo + active nav, search centre).
const NAV = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/nodes", label: "Edge Nodes", icon: Globe, badge: "3" },
  { to: "/traffic", label: "Traffic", icon: Activity },
  { to: "/cache", label: "Cache", icon: Layers },
  { to: "/origins", label: "Origins", icon: Server },
  { to: "/routing", label: "Routing", icon: Route },
  { to: "/security", label: "Security", icon: Shield },
  { to: "/logs", label: "Logs", icon: List },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

const ZONES = ["cdn.edgex.dev", "assets.edgex.dev", "api.edgex.dev"];
const RANGES = ["1H", "6H", "24H", "7D", "30D"];

export default function Layout() {
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--sidebar)] lg:flex">
        <div className="flex h-[52px] items-center gap-2 border-b border-[var(--border)] px-4">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
            <path d="M12 2 L22 20 L16.5 20 L12 11 L7.5 20 L2 20 Z" fill="var(--orange)" />
          </svg>
          <span className="text-[17px] font-semibold tracking-tight">
            edge<span className="text-[var(--orange-soft)]">x</span>
          </span>
          <span className="rounded border border-[var(--border-strong)] px-1 py-px text-[9px] font-semibold tracking-wider text-[var(--muted)]">PRO</span>
          <ChevronsLeft size={15} className="ml-auto text-[var(--faint)]" aria-hidden />
        </div>

        <button type="button" className="mx-3 mt-3 flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-left text-[13px]">
          <Globe size={15} className="text-[var(--muted)]" aria-hidden />
          <span className="font-medium">edgex-platform</span>
          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--emerald-bright)]" aria-hidden />
          <ChevronDown size={14} className="text-[var(--faint)]" aria-hidden />
        </button>

        <label className="mx-3 mt-2 flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-[7px] text-[13px] text-[var(--muted)]">
          <Search size={14} aria-hidden />
          <input className="w-full bg-transparent outline-none placeholder:text-[var(--faint)]" placeholder="Search…" aria-label="Search" />
          <kbd className="mono text-[10px] text-[var(--faint)]">⌘K</kbd>
        </label>

        <nav className="mt-3 flex flex-col gap-px px-2" aria-label="Primary">
          {NAV.map(({ to, label, icon: Icon, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `relative flex items-center gap-2.5 rounded-md px-2.5 py-[7px] text-[13.5px] transition-colors ${
                  isActive
                    ? "bg-[var(--panel-2)] font-medium text-[var(--orange-soft)] before:absolute before:left-[-8px] before:top-1/2 before:h-5 before:w-[3px] before:-translate-y-1/2 before:rounded before:bg-[var(--orange)]"
                    : "text-[var(--muted)] hover:bg-[var(--panel)] hover:text-[var(--text)]"
                }`
              }
            >
              <Icon size={16} aria-hidden />
              {label}
              {badge && (
                <span className="ml-auto rounded bg-[var(--panel-3)] px-1.5 py-px text-[11px] text-[var(--muted)]">{badge}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <p className="mt-5 px-4 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--faint)]">ZONES</p>
        <div className="mt-1.5 flex flex-col px-2">
          {ZONES.map((z, i) => (
            <button key={z} type="button" className="flex items-center gap-2.5 rounded-md px-2.5 py-[6px] text-left text-[13px] text-[var(--muted)] hover:bg-[var(--panel)] hover:text-[var(--text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald-bright)]" aria-hidden />
              {z}
              {i === 0
                ? <ChevronRight size={14} className="ml-auto text-[var(--faint)]" aria-hidden />
                : <ChevronDown size={14} className="ml-auto text-[var(--faint)]" aria-hidden />}
            </button>
          ))}
          <button type="button" className="flex items-center gap-2.5 rounded-md px-2.5 py-[6px] text-left text-[13px] text-[var(--faint)] hover:text-[var(--text)]">
            <Plus size={14} aria-hidden /> Add zone
          </button>
        </div>

        <div className="mx-3 mb-2 mt-auto rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3">
          <p className="text-[12.5px] font-medium">Usage this month</p>
          <div className="mt-2 h-[5px] overflow-hidden rounded-full bg-[var(--panel-3)]" aria-hidden>
            <div className="h-full w-[68%] rounded-full bg-[var(--orange)]" />
          </div>
          <p className="mt-1.5 text-[11.5px] text-[var(--muted)]">312 GB / 1 TB</p>
          <p className="text-[11.5px] text-[var(--muted)]">68% of Pro quota →</p>
        </div>
        <div className="mx-3 mb-3 rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3">
          <p className="flex items-center gap-2 text-[12.5px] font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald-bright)]" aria-hidden />
            All systems operational
          </p>
          <p className="mt-0.5 pl-3.5 text-[11.5px] text-[var(--muted)]">3 PoPs · mock data</p>
        </div>
        <div className="flex items-center gap-2.5 border-t border-[var(--border)] px-4 py-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--panel-3)] text-[11px] font-semibold" aria-hidden>RS</span>
          <span className="leading-tight">
            <span className="block text-[13px] font-medium">Rishabh Sharma</span>
            <span className="block text-[11px] text-[var(--muted)]">Admin</span>
          </span>
          <span className="ml-auto text-[var(--faint)]" aria-hidden>···</span>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-[52px] flex-nowrap items-center gap-3 whitespace-nowrap border-b border-[var(--border)] bg-[var(--bg)] px-4">
          <span className="text-[13.5px] text-[var(--muted)]">
            Zones <span className="text-[var(--faint)]">/</span>{" "}
            <span className="font-medium text-[var(--text)]">cdn.edgex.dev</span>
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--panel)] px-2 py-[3px] text-[11.5px] text-[var(--emerald-bright)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald-bright)]" aria-hidden /> Live
          </span>

          <label className="mx-auto hidden w-[340px] min-w-0 shrink items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-[7px] text-[13px] text-[var(--muted)] 2xl:flex">
            <Search size={14} aria-hidden />
            <input className="w-full bg-transparent outline-none placeholder:text-[var(--faint)]" placeholder="Search domains, nodes, rules…" aria-label="Search domains" />
            <kbd className="mono text-[10px] text-[var(--faint)]">⌘K</kbd>
          </label>

          <div className="ml-auto flex items-center gap-2 xl:ml-0">
            <div className="hidden items-center rounded-lg border border-[var(--border)] bg-[var(--panel)] p-0.5 md:flex" role="group" aria-label="Time range">
              {RANGES.map((r) => (
                <button key={r} type="button" aria-pressed={r === "24H"}
                  className={`rounded-md px-2.5 py-1 text-[12px] ${r === "24H" ? "bg-[var(--panel-3)] font-medium text-[var(--text)]" : "text-[var(--muted)] hover:text-[var(--text)]"}`}>
                  {r}
                </button>
              ))}
              <button type="button" aria-label="Refresh" className="px-2 text-[var(--muted)] hover:text-[var(--text)]">
                <RefreshCw size={13} aria-hidden />
              </button>
            </div>
            <button type="button" className="hidden items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-[7px] text-[12.5px] md:flex">
              <Calendar size={14} className="text-[var(--muted)]" aria-hidden /> Last 24 hours
              <ChevronDown size={13} className="text-[var(--faint)]" aria-hidden />
            </button>
            <button type="button" aria-label="Notifications" className="text-[var(--muted)] hover:text-[var(--text)]"><Bell size={16} aria-hidden /></button>
            <button type="button" aria-label="Help" className="text-[var(--muted)] hover:text-[var(--text)]"><CircleHelp size={16} aria-hidden /></button>
            <button type="button" className="hidden items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-[7px] text-[12.5px] font-medium sm:flex">
              <Plus size={14} aria-hidden /> Purge cache
            </button>
            <button type="button" className="flex items-center gap-1.5 rounded-lg bg-[var(--emerald)] px-3.5 py-[7px] text-[12.5px] font-semibold text-black">
              Deploy config <ChevronDown size={13} aria-hidden />
            </button>
          </div>
        </header>
        <main className="min-w-0 flex-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
