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
shipped unchanged as static pages (`frontend/index.html` and
`frontend/edgex-node-detail/EdgeXNodeDetail.html`). The previous React
frontend was removed. Sidebar navigation between the two screens uses the
link paths already present in the supplied designs. Data shown on the screen is mock/demo data. Backend (Java 21 edge
engine, Spring Boot control plane) comes in later units.

Screenshots: `docs/unit1-overview.png` and `docs/edge-network.png`.

Live on AWS Amplify (app root `frontend`, build `npm run build`, output
`dist`); pushes to `main` redeploy automatically. The build copies both
screens byte for byte, so the deployed screens are exactly the supplied
designs with no changes.

## Setup

```bash
cd frontend
npm run build    # copies both screens to dist unchanged
```

## Folder structure

```
frontend/
  index.html    Exact supplied Overview screen (static, self contained)
  edgex-node-detail/EdgeXNodeDetail.html
                Exact supplied Edge Network screen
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

No secrets in the frontend. Everything in the static page is shipped to
the browser and is public by design, so API keys and tokens never go in
frontend code or env vars — they live only on the backend (control plane /
edge server) when it lands. `.env` files are gitignored and never
committed.
