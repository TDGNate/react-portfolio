import { useEffect, useRef } from "react";

const reducedQuery =
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

export const prefersReducedMotion = () => reducedQuery.matches;

export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/**
 * Eases values toward a target and sleeps once they arrive. The loop runs only
 * while something is moving, and the easing is frame-rate independent.
 */
export function createFollower(length, onChange, smoothing) {
  const now = new Array(length).fill(0);
  const goal = new Array(length).fill(0);
  let raf = 0;
  let last = 0;

  const frame = (time) => {
    const dt = clamp(time - last, 1, 50);
    last = time;
    const k = 1 - Math.pow(1 - smoothing, dt / 16.7);
    let moving = false;
    for (let i = 0; i < length; i++) {
      const gap = goal[i] - now[i];
      if (Math.abs(gap) > 0.0006) {
        now[i] += gap * k;
        moving = true;
      } else {
        now[i] = goal[i];
      }
    }
    onChange(now);
    raf = moving ? requestAnimationFrame(frame) : 0;
  };

  return {
    to(values, instant) {
      values.forEach((v, i) => {
        goal[i] = v;
        if (instant) now[i] = v;
      });
      if (instant) {
        onChange(now);
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}

/**
 * Calls onProgress(value) as the page scrolls, only while the element is near
 * the viewport. `measure(rect, viewportHeight)` turns the element's box into
 * the number you want; the default is 0 to 1 across the element's full pass.
 */
export function useScrollProgress(ref, onProgress, options = {}) {
  const latest = useRef({ onProgress, options });
  latest.current = { onProgress, options };

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const follower = createFollower(
      1,
      ([v]) => latest.current.onProgress(v),
      latest.current.options.smoothing || 0.16
    );
    let first = true;
    let near = false;
    let queued = 0;

    const read = () => {
      queued = 0;
      const measure =
        latest.current.options.measure ||
        ((rect, vh) => clamp((vh - rect.top) / (vh + rect.height)));
      follower.to(
        [measure(el.getBoundingClientRect(), window.innerHeight)],
        first || prefersReducedMotion()
      );
      first = false;
    };
    const request = () => {
      if (near && !queued) queued = requestAnimationFrame(read);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (!queued) queued = requestAnimationFrame(read);
      },
      { rootMargin: "20% 0px" }
    );
    observer.observe(el);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(queued);
      follower.stop();
    };
  }, [ref]);
}

/**
 * Writes the pointer's eased position (-1 to 1 from the viewport centre) to
 * --mx and --my on the element. Mouse only, and never re-renders React.
 */
export function usePointerVars(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return undefined;
    }
    const follower = createFollower(
      2,
      ([x, y]) => {
        el.style.setProperty("--mx", x.toFixed(4));
        el.style.setProperty("--my", y.toFixed(4));
      },
      0.09
    );
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(el);
    const move = (e) => {
      if (!visible) return;
      follower.to([
        (e.clientX / window.innerWidth) * 2 - 1,
        (e.clientY / window.innerHeight) * 2 - 1,
      ]);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      follower.stop();
    };
  }, [ref]);
}

/** Sets data-live on the element so CSS loops pause while it is off-screen. */
export function useOnScreen(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      el.dataset.live = String(entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}
