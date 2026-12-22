import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { prefersReducedMotion } from "../hooks/motion";

const positions = new Map();

/**
 * Scroll behaviour for client-side navigation:
 *   back/forward   return to where that entry was left
 *   #hash          go to the section, smoothly when already on the page
 *   new page       start at the top and move focus to <main>
 */
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const lastPath = useRef(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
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
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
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
