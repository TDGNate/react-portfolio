import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ThemeProvider } from "./theme/ThemeContext";
import Nav from "./components/Nav";
import ScrollToHash from "./components/ScrollToHash";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import NotFound from "./pages/NotFound";

import "./styles/global.css";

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
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <ScrollToHash />
        </div>
      </Router>
    </ThemeProvider>
  );
}
