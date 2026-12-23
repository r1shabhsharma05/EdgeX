import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Overview from "./pages/Overview";
import Placeholder from "./pages/Placeholder";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="nodes" element={<Placeholder title="Edge Nodes" plan="Next unit: node cards, region detail, CPU/RAM, uptime — from GET /api/v1/nodes." />} />
          <Route path="traffic" element={<Placeholder title="Traffic Analytics" plan="Next unit: requests over time, bandwidth, status codes, latency — from GET /api/v1/analytics/traffic." />} />
          <Route path="cache" element={<Placeholder title="Cache Management" plan="Next unit: HIT/MISS, cache size, TTL rules, purge — from GET /api/v1/analytics/cache and POST /api/v1/cache/purge." />} />
          <Route path="origins" element={<Placeholder title="Origin Management" plan="Next unit: origin URL, status, response time, config — from GET/POST /api/v1/origins." />} />
          <Route path="routing" element={<Placeholder title="Routing" plan="Next unit: routing algorithm, edge selection, failover — from GET /api/v1/routing/config." />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
