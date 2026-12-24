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

Unit 1 (frontend shell + Overview) is built. Data is **mock**, clearly
labelled, behind a service layer shaped like the planned API contracts.
Backend (Java 21 edge engine, Spring Boot control plane) comes in later units.

Design: **A + B, matched panel by panel to the picked reference images.**
The first screen follows the Edge Command reference: sidebar with usage
card, Production topbar with Deploy action, 4 KPI cards, real-geography
dotted world map with glowing lat/lng pins and orange route arcs, node
health rail with live throughput, and requests / cache performance / top
regions panels. Below it, the Graphite Ops sections continue on scroll:
traffic chart, cache status, top edge locations, origins, recent events.
Emerald = status language, orange = live traffic/active nav.
Screenshots: `docs/unit1-overview.png` (first screen) and
`docs/unit1-overview-full.png` (full page).

Panel sizes, corner radius (14px cards, 9px controls), typography
(Inter system stack, tabular numbers) and KPI sparklines (thin smooth
lines with gradient fill, bottom-right of each card) follow the
reference proportions. The Global Edge Network map is wide in its row
and viewport-height aware (510–540px on desktop), so the whole map and
node health rail are visible without scrolling on a laptop screen; at
1920×1080 the full first screen including requests / cache / regions
fits in one viewport. Spacing was audited as a real user at
1920 / 1536 / 1440 / 1280 / 1024 / 768 / 390px: no horizontal overflow,
no panel content overflowing its card, and no row overlapping the next.
Below desktop the panels stack instead of crushing — KPI cards go
4 → 2 → 1 columns, search collapses to an icon under 1280px, and node
health moves below the map. Live on AWS
Amplify (app root `frontend`, build `npm run build`, output `dist`);
pushes to `main` redeploy automatically.

## Setup

```bash
cd frontend
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # typecheck + production build
```

Stack: React 19 + Vite + TypeScript + Tailwind CSS v4, React Router,
Apache ECharts (via EvilCharts blocks), Lucide icons.

## Folder structure (and why)

```
frontend/src/
  components/   Layout (app shell), RegionMap — reused UI pieces
  pages/        One file per screen (Overview built, rest honest placeholders)
  services/     api.ts — the ONLY data source the UI talks to
  data/         mock.ts — fake data, labelled, imported only by services
  lib/          types.ts — API contract types shared by UI and services
docs/
  INTERVIEW-NOTES.md — decisions, call flow, Q&A per unit
```

The service layer is the key decision: UI calls `getOverview()`,
`getNodes()`, `getTraffic()`; today they return mock data, tomorrow each
becomes one `fetch()` to `/api/v1/...`. The UI does not change when the
backend arrives.

## Roadmap

1. Frontend dashboard (in progress — Overview done)
2. Single-node CDN engine (Java 21): origin → edge → disk cache HIT/MISS/TTL
3. Advanced cache: LRU/LFU, invalidation, request coalescing
4. Control plane APIs (Spring Boot) + PostgreSQL
5. Multi-edge network (Docker), intelligent routing
6. Fault tolerance + security, monitoring (Prometheus/Grafana)
7. AI predictive prefetch (Python/FastAPI), C optimization, cloud deployment

Benchmarks will be measured on identical hardware/payloads/traces and
reported as measured — never invented.

## Charts

Requests over time, latency percentiles and live throughput use
[EvilCharts](https://evilcharts.com) ECharts blocks (MIT, Copyright
(c) 2026 Gurbinder) installed through the shadcn registry
(`@evilcharts/shipments-echarts-line-chart`,
`@evilcharts/latency-echarts-area-chart`,
`@evilcharts/payouts-echarts-line-chart`), with EdgeX mock data and
accent colors. KPI sparklines are small inline SVG.

## Map data

World map dots are generated from real geography with
[dotted-map](https://github.com/NTag/dotted-map) (MIT) by
`frontend/scripts/generate-world-dots.mjs`; pin positions are lat/lng
projections. Regenerate with `node scripts/generate-world-dots.mjs`
from `frontend/`.

## Security

No secrets in the frontend. Anything prefixed `VITE_` is shipped to the
browser and is public by design, so API keys and tokens never go in
frontend env vars — they live only on the backend (control plane /
edge server) when it lands. `.env` files are gitignored and never
committed.
