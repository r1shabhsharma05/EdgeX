import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Overview from './pages/overview/Overview';
import EdgeNetwork from './pages/edge-network/EdgeNetwork';
import SettingsProfile from './pages/settings-profile/SettingsProfile';
import CacheRules from './pages/cache-rules/CacheRules';
import Origins from './pages/origins/Origins';
import SslTls from './pages/ssl-tls/SslTls';
import LogExplorer from './pages/log-explorer/LogExplorer';
import Analytics from './pages/analytics/Analytics';
import Waf from './pages/waf/Waf';
import { useScrollReveal } from './hooks/use-scroll-reveal';
import { initSmoothScroll } from './lib/smooth-scroll';
import { initZoneMenu } from './lib/zone-menu';
import { initHig } from './lib/hig';
import './index.css';

const queryClient = new QueryClient();

// Lenis Smooth: smooth wheel scroll (Reveal hook ke saath sirf ye do effect)
initSmoothScroll();
initZoneMenu();
initHig();

function RevealOnScroll() {
  useScrollReveal();
  return null;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <RevealOnScroll />
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/edgex-overview/EdgeXOverview.html" element={<Overview />} />
        <Route path="/edge-network" element={<EdgeNetwork />} />
        <Route path="/edgex-node-detail/EdgeXNodeDetail.html" element={<EdgeNetwork />} />
        <Route path="/settings" element={<SettingsProfile />} />
        <Route path="/cache-rules" element={<CacheRules />} />
        <Route path="/edgex-cache-rules/EdgeXCacheRules.html" element={<CacheRules />} />
        <Route path="/edgex-account-settings/EdgeXAccountSettings.html" element={<SettingsProfile />} />
        <Route path="/origins" element={<Origins />} />
        <Route path="/edgex-origins/EdgeXOrigins.html" element={<Origins />} />
        <Route path="/ssl-tls" element={<SslTls />} />
        <Route path="/edgex-ssl-tls/EdgeXSslTls.html" element={<SslTls />} />
        <Route path="/log-explorer" element={<LogExplorer />} />
        <Route path="/edgex-log-explorer/EdgeXLogExplorer.html" element={<LogExplorer />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/edgex-analytics/EdgeXAnalytics.html" element={<Analytics />} />
        <Route path="/waf" element={<Waf />} />
        <Route path="/edgex-waf-security/EdgeXWafSecurity.html" element={<Waf />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
