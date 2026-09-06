import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import PillarsPage from "./pages/Pillars";
import Admissions from "./pages/Admissions";
import Contact from "./pages/Contact";

/* Scroll to top on route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* Slim gold bar across the top showing reading progress */
function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const handler = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => { window.removeEventListener("scroll", handler); window.removeEventListener("resize", handler); };
  }, []);
  return <div className="scroll-progress" style={{ width: `${pct}%` }} />;
}

function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // The header is fixed, so a spacer has to reserve exactly its height.
  // It is not a constant: the top bar wraps to two or three lines on narrow
  // screens, so measure it instead of guessing.
  const headerRef = useRef(null);
  const [headerH, setHeaderH] = useState(115);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const measure = () => setHeaderH(el.getBoundingClientRect().height);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{
      fontFamily: "'Nunito', sans-serif",
      margin: 0, padding: 0,
      maxWidth: 1920,
      marginLeft: "auto",
      marginRight: "auto",
    }}>
      <ScrollToTop />
      <ScrollProgress />
      <div ref={headerRef} style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000 }}>
        <TopBar />
        <Navbar scrolled={scrolled} />
      </div>
      {/* spacer matches the measured header height, at every breakpoint */}
      <div style={{ height: headerH }} />

      {/* key on pathname → re-mounts and replays the entrance animation per page */}
      <div key={pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/pillars" element={<PillarsPage />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
