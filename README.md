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

Design: **A + B, matched panel by panel to the picked reference images** —
Graphite Ops chrome (workspace/zones sidebar, breadcrumb + time-range
topbar, 4 KPI cards with sparklines, traffic + cache status panels, top
locations / origins / recent events) with the Edge Command map panel
(dotted world map, glowing pins, orange route arcs) and node health rail
on Overview. Emerald = status language, orange = live traffic/active nav.
Screenshot: `docs/unit1-overview.png`.

## Setup

```bash
cd frontend
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # typecheck + production build
```

Stack: React 19 + Vite + TypeScript + Tailwind CSS v4, React Router,
Recharts, Lucide icons.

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
