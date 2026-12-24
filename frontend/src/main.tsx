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
          <Route path="ssl" element={<Placeholder title="SSL / TLS" plan="Later unit: certificates, TLS versions, signed URLs." />} />
          <Route path="cache" element={<Placeholder title="Cache Management" plan="Next unit: HIT/MISS, cache size, TTL rules, purge — from GET /api/v1/analytics/cache and POST /api/v1/cache/purge." />} />
          <Route path="origins" element={<Placeholder title="Origin Management" plan="Next unit: origin URL, status, response time, config — from GET/POST /api/v1/origins." />} />
          <Route path="waf" element={<Placeholder title="WAF & Security" plan="Later unit: rate limits, audit logs, API keys." />} />
          <Route path="analytics" element={<Placeholder title="Analytics" plan="Later unit: traffic analytics, cache performance, top regions." />} />
          <Route path="logs" element={<Placeholder title="Logs" plan="Later unit: request logs, alerts, error rates." />} />
          <Route path="settings" element={<Placeholder title="Settings" plan="Later unit: admin profile, roles, system configuration." />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
