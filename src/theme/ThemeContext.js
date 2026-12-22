import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../hooks/motion";

const ThemeContext = createContext(null);
const STORAGE_KEY = "nate-theme";

// public/index.html resolves the theme (?theme, saved choice, then system) and
// sets it on <html> before first paint, so React only has to read it back.
const currentMode = () =>
  document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";

function applyMode(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = mode === "dark" ? "#0b0810" : "#f8f7fb";
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(currentMode);

  const toggle = useCallback((event) => {
    const next = currentMode() === "dark" ? "light" : "dark";
    const swap = () => {
      applyMode(next);
      flushSync(() => setMode(next));
    };
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {}

    if (!document.startViewTransition || prefersReducedMotion()) {
      swap();
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const transition = document.startViewTransition(swap);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 480,
            easing: "cubic-bezier(0.77, 0, 0.175, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});
  }, []);

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle]);
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
