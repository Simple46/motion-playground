import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RouteMeta from "./components/RouteMeta";
import RouteFallback from "./components/RouteFallback";
import ErrorBoundary from "./components/ErrorBoundary";
import OfflineGate from "./components/offline/OfflineGate";
import Showcase from "./pages/Showcase";
import { PageTransitionProvider } from "./context/PageTransition";

const ThemeStudio = lazy(() => import("./pages/ThemeStudio"));
const Components = lazy(() => import("./pages/Components"));
const Templates = lazy(() => import("./pages/Templates"));
const TemplateView = lazy(() => import("./pages/TemplateView"));
const SpringPlayground = lazy(() => import("./pages/SpringPlayground"));
const Lab = lazy(() => import("./pages/Lab"));
const LabExperiment = lazy(() => import("./pages/LabExperiment"));
const Offline = lazy(() => import("./pages/Offline"));
const NotFound = lazy(() => import("./pages/NotFound"));
const LabCollection = lazy(() => import("./pages/LabCollection"));
const Studio = lazy(() => import("./pages/Studio"));
const Arcade = lazy(() => import("./pages/Arcade"));
const ArcadeGame = lazy(() => import("./pages/ArcadeGame"));
const CardMaker = lazy(() => import("./pages/CardMaker"));
const CardView = lazy(() => import("./pages/CardView"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <PageTransitionProvider>
      <ScrollToTop />
      <RouteMeta />
      <Navbar />

      <ErrorBoundary key={pathname}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Showcase />} />
            <Route path="/theme" element={<ThemeStudio />} />
            <Route path="/components" element={<Components />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/templates/:id" element={<TemplateView />} />
            <Route path="/playground" element={<SpringPlayground />} />
            <Route path="/lab" element={<Lab />} />
            <Route path="/arcade" element={<Arcade />} />
            <Route path="/arcade/:id" element={<ArcadeGame />} />
            <Route path="/cards" element={<CardMaker />} />
            <Route path="/card" element={<CardView />} />
            <Route path="/lab/collection" element={<LabCollection />} />
            <Route path="/lab/:id" element={<LabExperiment />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/offline" element={<Offline />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>

      <Footer />
      <OfflineGate />
    </PageTransitionProvider>
  );
}
