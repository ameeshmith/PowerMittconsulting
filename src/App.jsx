import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from './hooks/useScrollToTop';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import PageLoader from './components/PageLoader/PageLoader';
import Motion from './components/Motion/Motion';
import './components/Brand/Brand.css';

// Lazy-loaded route components for optimal performance & code splitting
const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Services = lazy(() => import('./pages/Services/Services'));
const PowerSystems = lazy(() => import('./pages/PowerSystems/PowerSystems'));
const EnergyTransitionService = lazy(() => import('./pages/EnergyTransitionService/EnergyTransitionService'));
const CarbonCapture = lazy(() => import('./pages/CarbonCapture/CarbonCapture'));
const IndustrialInfrastructure = lazy(() => import('./pages/IndustrialInfrastructure/IndustrialInfrastructure'));
const OwnersEngineering = lazy(() => import('./pages/OwnersEngineering/OwnersEngineering'));
const Industries = lazy(() => import('./pages/Industries/Industries'));
const OilGas = lazy(() => import('./pages/OilGas/OilGas'));
const MiningResources = lazy(() => import('./pages/MiningResources/MiningResources'));
const EnergyUtilities = lazy(() => import('./pages/EnergyUtilities/EnergyUtilities'));
const Industrial = lazy(() => import('./pages/Industrial/Industrial'));
const Projects = lazy(() => import('./pages/Projects/Projects'));
const Insights = lazy(() => import('./pages/Insights/Insights'));
const InsightDetail = lazy(() => import('./pages/InsightDetail/InsightDetail'));
// The author portal's passcode check runs in the browser, so on a public static site it is
// not real access control. It is therefore excluded from production builds unless
// VITE_ENABLE_ADMIN=true is set at build time.
const ADMIN_ENABLED = import.meta.env.DEV || import.meta.env.VITE_ENABLE_ADMIN === 'true';
const Admin = ADMIN_ENABLED ? lazy(() => import('./pages/Admin/Admin')) : null;
const Contact = lazy(() => import('./pages/Contact/Contact'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

import './styles/global.css';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Motion />
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/power-systems" element={<PowerSystems />} />
          <Route path="/services/energy-transition" element={<EnergyTransitionService />} />
          <Route path="/services/carbon-capture" element={<CarbonCapture />} />
          <Route path="/services/industrial-infrastructure" element={<IndustrialInfrastructure />} />
          <Route path="/services/owners-engineering" element={<OwnersEngineering />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/oil-gas" element={<OilGas />} />
          <Route path="/industries/mining-resources" element={<MiningResources />} />
          <Route path="/industries/energy-utilities" element={<EnergyUtilities />} />
          <Route path="/industries/industrial" element={<Industrial />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<InsightDetail />} />
          {ADMIN_ENABLED && <Route path="/admin" element={<Admin />} />}
          <Route path="/energy-transition" element={<Navigate to="/services/energy-transition" replace />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  );
}
