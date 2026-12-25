
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

// Main pages
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ExperiencePage from "./pages/ExperiencePage";
import ContactPage from "./pages/ContactPage";

// Project pages
import CyberSecurity from "./pages/CyberSecurity";
import Theoreme from "./pages/Theoreme";
import Droites from "./pages/Droites";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Project details */}
        <Route path="/projects/cybersecurity" element={<CyberSecurity />} />
        <Route path="/projects/theoreme" element={<Theoreme />} />
        <Route path="/projects/droites" element={<Droites />} />

        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
