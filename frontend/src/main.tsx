import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Overview from './pages/Overview';
import EdgeNetwork from './pages/EdgeNetwork';
import './index.css';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/edgex-overview/EdgeXOverview.html" element={<Overview />} />
        <Route path="/edge-network" element={<EdgeNetwork />} />
        <Route path="/edgex-node-detail/EdgeXNodeDetail.html" element={<EdgeNetwork />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
