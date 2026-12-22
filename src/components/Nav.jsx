import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../theme/ThemeContext";
import { Button, Icon } from "./ui";
import { RESUME_URL } from "../data/portfolio";
import "../styles/nav.css";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "faith", label: "Faith" },
  { id: "contact", label: "Contact" },
];

// Which home section sits at the middle of the screen.
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          const { id } = entry.target;
          if (entry.isIntersecting) setActive(id);
          else setActive((now) => (now === id ? null : now));
        }),
      { rootMargin: "-45% 0px -54% 0px" }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [enabled]);
  return active;
}

function ThemeSwitch() {
  const { mode, toggle } = useTheme();
  const next = mode === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className="theme-switch"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
    >
      {/* A sun whose disc is eclipsed into a moon. */}
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <mask id="moon">
          <rect width="24" height="24" fill="#fff" />
          <circle className="ts-shade" cx="17" cy="7.5" r="7" fill="#000" />
        </mask>
        <circle className="ts-disc" cx="12" cy="12" r="8" fill="currentColor" mask="url(#moon)" />
        <path
          className="ts-rays"
          d="M12 1.5v2.4M12 20.1v2.4M1.5 12h2.4M20.1 12h2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

export default function Nav() {
  const { pathname, key } = useLocation();
  const [open, setOpen] = useState(false);
  const nav = useRef(null);
  const burger = useRef(null);
  const section = useActiveSection(pathname === "/");
  const active = pathname.startsWith("/projects") ? "projects" : section;

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current.focus();
    };
    const onDown = (e) => {
      if (!nav.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const links = LINKS.map(({ id, label }) => (
    <li key={id}>
      <Link
        to={id === "projects" && pathname !== "/" ? "/projects" : `/#${id}`}
        className="nav-link"
        aria-current={active === id ? "true" : undefined}
        onClick={() => setOpen(false)}
      >
        {label}
      </Link>
    </li>
  ));

  return (
    <header
      className="nav"
      ref={nav}
      onBlur={(e) => {
        // Tabbing out of the open menu closes it.
        if (e.relatedTarget && !nav.current.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <nav className="nav-bar" aria-label="Main">
        <Link to="/" className="nav-logo" aria-label="Nate Mc, home">
          Nate Mc
        </Link>
        <ul className="nav-links">{links}</ul>
        <div className="nav-tools">
          <ThemeSwitch />
          <Button href={RESUME_URL} small>
            Resume
          </Button>
          <button
            type="button"
            ref={burger}
            className="nav-burger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav-menu"
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </nav>
      <ul id="nav-menu" className="nav-menu" data-open={open} inert={open ? undefined : ""}>
        {links}
      </ul>
    </header>
  );
}
