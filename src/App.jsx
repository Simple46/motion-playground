import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Showcase from "./pages/Showcase";
import ThemeStudio from "./pages/ThemeStudio";
import Components from "./pages/Components";
import Templates from "./pages/Templates";
import TemplateView from "./pages/TemplateView";
import { PageTransitionProvider } from "./context/PageTransition";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <PageTransitionProvider>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Showcase />} />
        <Route path="/theme" element={<ThemeStudio />} />
        <Route path="/components" element={<Components />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/templates/:id" element={<TemplateView />} />
      </Routes>
      <Footer />
    </PageTransitionProvider>
  );
}
