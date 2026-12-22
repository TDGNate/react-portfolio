import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { prefersReducedMotion } from "../hooks/motion";

const STORE = "nate-scroll";
const positions = new Map();
// After a refresh, pick up where the visitor was.
try {
  const [entry] = performance.getEntriesByType("navigation");
  if (["reload", "back_forward"].includes(entry?.type)) {
    JSON.parse(sessionStorage.getItem(STORE) || "[]").forEach(([k, y]) =>
      positions.set(k, y)
    );
  }
} catch (e) {}

const targetOf = (hash) => {
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch (e) {
    return null; // a malformed address
  }
};

/**
 * Scroll behaviour for client-side navigation:
 *   back, forward, refresh   return to where that entry was left
 *   #hash                    go to the section, smoothly when already on the page
 *   new page                 start at the top and move focus to <main>
 */
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const lastPath = useRef(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const store = () => {
      try {
        sessionStorage.setItem(STORE, JSON.stringify([...positions]));
      } catch (e) {}
    };
    window.addEventListener("pagehide", store);
    return () => window.removeEventListener("pagehide", store);
  }, []);

  // Remember this entry's position until it is left.
  useEffect(() => {
    const save = () => positions.set(key, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [key]);

  useLayoutEffect(() => {
    const samePage = lastPath.current === pathname;
    const firstLoad = lastPath.current === null;
    lastPath.current = pathname;

    if (type === "POP" && positions.has(key)) {
      window.scrollTo({ top: positions.get(key), behavior: "instant" });
      return undefined;
    }
    const behavior = samePage && !prefersReducedMotion() ? "smooth" : "instant";
    if (hash) {
      const go = () => {
        const el = targetOf(hash);
        if (el) el.scrollIntoView({ behavior, block: "start" });
      };
      const raf = requestAnimationFrame(go);
      return () => cancelAnimationFrame(raf);
    }
    if (firstLoad && window.scrollY === 0) return undefined;
    window.scrollTo({ top: 0, behavior });
    if (!samePage) {
      const main = document.getElementById("main");
      if (main) main.focus({ preventScroll: true });
    }
    return undefined;
  }, [pathname, hash, key, type]);

  return null;
}
