import React from "react";
import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";

// First, so section styles can override the shared ones.
import "./styles/global.css";
import { ThemeProvider } from "./theme/ThemeContext";
import Nav from "./components/Nav";
import ScrollToHash from "./components/ScrollToHash";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="shell">
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Nav />
          <main id="main" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              {/* The files behind those pages on the host. */}
              <Route path="/index.html" element={<Navigate to="/" replace />} />
              <Route path="/projects.html" element={<Navigate to="/projects" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <ScrollToHash />
        </div>
      </Router>
    </ThemeProvider>
  );
}
