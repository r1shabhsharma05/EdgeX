import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Overview from './pages/overview/Overview';
import EdgeNetwork from './pages/edge-network/EdgeNetwork';
import SettingsProfile from './pages/settings-profile/SettingsProfile';
import CacheRules from './pages/cache-rules/CacheRules';
import { useScrollReveal } from './hooks/use-scroll-reveal';
import { initSmoothScroll } from './lib/smooth-scroll';
import './index.css';

const queryClient = new QueryClient();

// Lenis Smooth: smooth wheel scroll (Reveal hook ke saath sirf ye do effect)
initSmoothScroll();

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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
