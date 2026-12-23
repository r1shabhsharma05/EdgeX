import { NavLink, Outlet } from "react-router-dom";
import { Activity, Database, Globe, LayoutDashboard, Route, Search, Server } from "lucide-react";

// App shell, Direction A (Graphite Ops): fixed sidebar + slim topbar.
// Pattern source: BoardUI dashboard shell + shadcn/ui sidebar conventions,
// implemented with plain Tailwind tokens (no extra dependency for Unit 1).
const NAV = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/nodes", label: "Edge Nodes", icon: Server },
  { to: "/traffic", label: "Traffic", icon: Activity },
  { to: "/cache", label: "Cache", icon: Database },
  { to: "/origins", label: "Origins", icon: Globe },
  { to: "/routing", label: "Routing", icon: Route },
];

export default function Layout() {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--panel)] md:flex">
        <div className="flex h-14 items-center gap-2 px-5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-[var(--emerald)] font-bold text-black">E</span>
          <span className="text-[15px] font-semibold tracking-tight">EdgeX</span>
          <span className="text-xs text-[var(--muted)]">CDN Console</span>
        </div>
        <nav className="flex flex-col gap-1 px-3 py-2" aria-label="Primary">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-[var(--panel-2)] text-[var(--text)]"
                    : "text-[var(--muted)] hover:bg-[var(--panel-2)] hover:text-[var(--text)]"
                }`
              }
            >
              <Icon size={16} aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
        <p className="mt-auto px-5 pb-5 text-xs leading-relaxed text-[var(--muted)]">
          Management plane only. Content is served by edge nodes, never by this dashboard.
        </p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-4 border-b border-[var(--border)] px-5">
          <span className="font-semibold md:hidden">EdgeX</span>
          <label className="hidden items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--panel)] px-3 py-1.5 text-sm text-[var(--muted)] sm:flex">
            <Search size={14} aria-hidden />
            <input
              className="w-44 bg-transparent outline-none placeholder:text-[var(--muted)]"
              placeholder="Search nodes, origins…"
              aria-label="Search"
            />
            <kbd className="mono text-[11px]">⌘K</kbd>
          </label>
          <span className="ml-auto flex items-center gap-2 text-sm text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--emerald)]" aria-hidden />
            All regions reporting
          </span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--panel-2)] text-xs font-semibold" aria-label="Account">RS</span>
        </header>
        <main className="min-w-0 flex-1 p-5 lg:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
