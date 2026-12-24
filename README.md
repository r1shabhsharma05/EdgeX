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

The Overview and Edge Network screens are the exact supplied designs,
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
(map zoomed to 130% by default), Node Health, Requests over time, Cache
Performance and Top Regions are all fully visible at 1366x700 and larger
laptop sizes, with the sidebar narrowed and no detail overlap or clipping. Sidebar navigation between the two screens uses the
link paths already present in the supplied designs. Data shown is
mock/demo data behind a service layer (`frontend/src/services/`, mock
labelled in `mock.ts`); the Java control plane will serve the same shapes
from `/api/v1` later. Backend (Java 21 edge engine, Spring Boot control
plane) comes in later units.

Screenshots: `docs/unit1-overview.png`, `docs/edge-network.png`, and
`docs/first-screen-1366x700.png` (all Overview sections fully visible on
the first screen at laptop height, map at 130% zoom).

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
  index.html          Vite shell (fonts + root)
  src/main.tsx        Router: Overview + Edge Network (+ design .html aliases)
  src/pages/          Overview.tsx, EdgeNetwork.tsx (exact supplied designs)
                      *-interactions.ts (design behaviour, converted)
  src/services/       api.ts service layer, mock.ts labelled mock data
  src/store/          Zustand UI state
  src/components/     LiveThroughputChart (Recharts), SearchForm (RHF + Zod),
                      ui/ shadcn/ui Button + Input
  src/vendor/         d3-geo + topojson + Natural Earth data from the design
  tailwind.config.js  Design tokens from the supplied screens
docs/
  INTERVIEW-NOTES.md — decisions, call flow, Q&A per unit
  unit1-overview.png — Overview screenshot
  edge-network.png — Edge Network screenshot
```

## Roadmap

1. Frontend dashboard (Overview and Edge Network done)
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
