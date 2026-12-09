import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HubPage } from './pages/HubPage';
import { AlderFormPage } from './pages/alder/AlderFormPage';
import { AlderSummaryPage } from './pages/alder/AlderSummaryPage';
import { KestrelFormPage } from './pages/kestrel/KestrelFormPage';
import { KestrelSummaryPage } from './pages/kestrel/KestrelSummaryPage';
import { LindenFormPage } from './pages/linden/LindenFormPage';
import { LindenSummaryPage } from './pages/linden/LindenSummaryPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HubPage />} />

        {/* Demo 1: Home Repair & Dispatch */}
        <Route path="/home-repair" element={<AlderFormPage />} />
        <Route path="/home-repair/summary" element={<AlderSummaryPage />} />

        {/* Demo 2: Design & Consulting Studio */}
        <Route path="/studio-brief" element={<KestrelFormPage />} />
        <Route path="/studio-brief/summary" element={<KestrelSummaryPage />} />

        {/* Demo 3: Physiotherapy & Wellness Clinic */}
        <Route path="/wellness-booking" element={<LindenFormPage />} />
        <Route path="/wellness-booking/summary" element={<LindenSummaryPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
