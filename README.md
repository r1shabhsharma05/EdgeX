# EdgeX — Intelligent Distributed CDN

EdgeX is a learning/portfolio distributed-systems project: a working Content
Delivery Network built from scratch — edge caching, intelligent routing,
fault tolerance, and measurable performance. It is a student/research
platform inspired by CDN architecture, not a replacement for a commercial
global CDN.

## Architecture (two planes, kept separate)

- **Data plane (content delivery):** Client → Routing → Edge node → Cache →
  Origin (only on miss/revalidation) → Client. The edge server serves files.
- **Management plane (this dashboard):** Admin Dashboard → Control Plane API
  → PostgreSQL/Redis → edge configuration. The dashboard never serves
  content and never touches the database directly — REST/JSON only.

## Current state

The Overview, Edge Network, Cache Rules, Origins, SSL / TLS, Analytics, Log Explorer, WAF & Security, and Settings & Profile screens (all nine) are the exact supplied designs,
converted to the original frontend stack: React + Vite + TypeScript +
Tailwind (design tokens in `frontend/tailwind.config.js`) + shadcn/ui
(`frontend/src/components/ui/`, `components.json`) + React Router +
TanStack Query (mock service data + throughput polling) + Zustand (shared
UI state in `frontend/src/store/ui.ts`) + Recharts (Live Throughput
chart) + Lucide (search icon) + React Hook Form + Zod (global search
form validation). Every library is wired where it fits, none is dead.
Design, fonts and colours are unchanged; sizes are compacted so the whole
Overview fits the first screen without scrolling on laptop heights: the
Requests, Cache HIT, Nodes and P95 Latency KPI cards, Global Edge Network
(map zoomed to 115% by default), Node Health, Requests over time, Cache
Performance and Top Regions are all fully visible at 1366x700 and larger
laptop sizes, with the sidebar narrowed and no detail overlap or clipping.
The first screen fills the viewport height exactly, so the sections below
(Latency percentiles, Cache status and the rest) start below the fold and
never peek in half-cut; scrolling brings them in whole. Sidebar and profile navigation uses clean routes (`/`, `/edge-network/`,
`/cache-rules/`, `/origins/`, `/ssl-tls/`, `/analytics/`, `/log-explorer/`,
`/waf/`, `/settings/`) and every screen can reach every other
screen from its sidebar or profile, with the active item highlighted;
the build copies the app shell to each
route folder (and the old design `.html` alias paths) so clicks and
direct refresh work on Amplify static hosting without an SPA rewrite.
Edge Network has a node selector with six mock nodes (Mumbai, Delhi, Singapore, Frankfurt, London, Virginia) served by the mock service layer; selecting a node updates the title, health, latency, requests, CPU, cache, chart and events, Overview node health rows open the same node via `/edge-network/?node=<id>`, and the selector is keyboard accessible and mobile responsive. Cache Rules has the rule inspector, toggles, filter tabs, URL simulator,
quick purge, and create/edit drawer from the supplied design, with KPI
count-up and bar hover detail. Origins has the pool table, inspector,
health probe and add origin drawer. SSL / TLS has encryption mode,
certificate table and issue/upload flows. Analytics has traffic and
latency charts with count-up KPIs. Log Explorer has the live event
table with filters. WAF has the rule simulator, toggles and managed
rulesets. Every screen shares the same topbar: zone, environment and
time dropdowns, notifications and help panels always paint above the
cards, the sidebar zone selector switches acme-platform / api.acme.io /
cdn.acme.io on every screen, and the Cmd+K search palette scrolls
inside its own panel while the background stays locked. The whole
dashboard is mobile responsive: below 1024px the sidebar becomes a
hamburger drawer, the topbar wraps with full width search, panels stay
inside the viewport, and tables scroll within their cards with no
horizontal page overflow; the desktop design is unchanged. An Apple
Human Interface Guidelines pass keeps the dark design exact while fixing
accessibility on all nine screens: small gray text passes 4.5:1 contrast
(#9CA3AF on #13161C is 7.14:1 in dark, #4B5563 on white is 7.56:1 in
light), mobile touch targets are at least 44x44px with the same visual
size, a light appearance follows the system setting with a topbar toggle
(semantic colour tokens in `frontend/src/index.css`, behaviour in
`frontend/src/lib/hig.ts`), every chart is keyboard focusable with a
screen reader summary, the map pans with arrow keys and zooms with plus
and minus (0 or R resets), live polling numbers are not announced by
screen readers (only toasts are polite live regions), count-up and chart
drawing run only on first load and refresh updates numbers directly,
and mobile body text is 15px while desktop stays 13px. On load or refresh the
page animates in smoothly: sidebar and topbar first, then each section one
by one (fade and slide), headings reveal, chart lines draw (including Requests over time and
Latency percentiles, like Live Throughput), the Cache Performance
donut fills around the circle from 0 to its destination with its
segments in order, the Top Regions bars and the Cache Status stacked
and column bars fill from 0 to their destinations, and the big KPI
numbers count up to their final values. Hovering any chart shows a dark
detail tooltip that follows the mouse: Requests over time (crosshair),
Live Throughput, Cache Performance donut segments, KPI sparklines, latency
percentiles, cache status bars, Top Regions, node latency sparklines, and
the Edge Network CPU and latency chart. Smooth scrolling uses Lenis
(official `lenis` package, pinned 1.3.32, MIT licence) with only the Smooth
and Reveal effects: smooth wheel scroll plus below-the-fold sections
revealing on scroll. No snap, parallax, progress, velocity, jump or floaty
effects. All motion respects `prefers-reduced-motion`. The dashboard profile shows Rishabh Sharma with RS initials on every screen, and clicking the profile or the Settings nav opens the Settings & Profile screen. Data shown is
mock/demo data behind a service layer (`frontend/src/services/`, mock
labelled in `mock.ts`); the Java control plane will serve the same shapes
from `/api/v1` later. Backend (Java 21 edge engine, Spring Boot control
plane) comes in later units.

Screenshots: `docs/unit1-overview.png`, `docs/edge-network.png`, `docs/settings-profile.png`, `docs/cache-rules.png`, and
`docs/first-screen-1366x700.png` (all Overview sections fully visible on
the first screen at laptop height, map at 115% zoom).

Live on AWS Amplify (app root `frontend`, build `npm run build`, output
`dist`); pushes to `main` redeploy automatically.

## Setup

```bash
cd frontend
npm install
npm run dev      # local dev server
npm run build    # typecheck + Vite build to dist
```

## Folder structure

```
frontend/
  index.html                 Vite shell (fonts + root div)
  tailwind.config.js         Design tokens (colours, fonts, spacing)
  src/
    main.tsx                 Router: kaunsi screen kis URL pe khulegi
    index.css                Global style + load animation + tooltip
    pages/                   Har screen ka apna folder, messy nahi
      overview/              Overview screen + uski interactions
      edge-network/          Edge Network screen + interactions
      settings-profile/      Settings & Profile screen + interactions
      cache-rules/           Cache Rules screen + interactions
      origins/               Origins screen + interactions
      ssl-tls/               SSL / TLS screen + interactions
      analytics/             Analytics screen + interactions
      log-explorer/          Log Explorer screen + interactions
      waf/                   WAF & Security screen + interactions
    components/              Dobara use hone wale hisse
      ui/                    shadcn/ui Button + Input
      LiveThroughputChart    Recharts live chart
      SearchForm             Search form (React Hook Form + Zod)
    services/                Data kahan se aayega
      api.ts                 Page sirf ye functions call karta hai
      mock.ts                Abhi ka demo data, saaf labelled mock
    store/                   Zustand: shared UI state (screen, search)
    hooks/                   React hooks (scroll reveal)
    lib/                     Chhoti madad wali cheezein
      chart-hover.ts         Chart hover tooltip
      smooth-scroll.ts       Lenis smooth scroll setup
      utils.ts               Class name helper (shadcn)
    vendor/                  Design se aaya map data (d3-geo, Natural Earth)
docs/
  INTERVIEW-NOTES.md — decisions, call flow, Q&A per unit
  unit1-overview.png — Overview screenshot
  edge-network.png — Edge Network screenshot
  settings-profile.png — Settings & Profile screenshot
  cache-rules.png — Cache Rules screenshot
```

Simple shabdon me: screen ka code `pages/` me, dobara use wala hissa
`components/` me, data `services/` se, shared state `store/` me, aur
chhote helper `lib/` aur `hooks/` me. Backend aane pe sirf `services/`
ke andar Java API judegi, screen ka code same rahega.

## Roadmap

1. Frontend dashboard (all nine screens done: Overview, Edge Network, Cache Rules, Origins, SSL / TLS, Analytics, Log Explorer, WAF & Security, Settings & Profile)
2. Single-node CDN engine (Java 21): origin → edge → disk cache HIT/MISS/TTL
3. Advanced cache: LRU/LFU, invalidation, request coalescing
4. Control plane APIs (Spring Boot) + PostgreSQL
5. Multi-edge network (Docker), intelligent routing
6. Fault tolerance + security, monitoring (Prometheus/Grafana)
7. AI predictive prefetch (Python/FastAPI), C optimization, cloud deployment

Benchmarks will be measured on identical hardware/payloads/traces and
reported as measured — never invented.

## Security

No secrets in the frontend. Everything in the frontend bundle is shipped to
the browser and is public by design, so API keys and tokens never go in
frontend code or env vars — they live only on the backend (control plane /
edge server) when it lands. `.env` files are gitignored and never
committed.
