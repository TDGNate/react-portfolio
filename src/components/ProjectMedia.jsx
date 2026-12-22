import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../hooks/motion";

const savesData = () =>
  typeof navigator !== "undefined" && Boolean(navigator.connection?.saveData);

const SETTLE = 180; // ms without scrolling

/**
 * A project screenshot, or a silent loop with the screenshot as its poster.
 * The video file is only requested once the frame is near the viewport, plays
 * while mostly on screen once scrolling settles, and can always be paused. Reduced motion and
 * Save-Data get the poster alone.
 *   fit, position, background   how the shot sits in its 16:10 frame
 */
export default function ProjectMedia({
  media,
  title,
  fit = "cover",
  position = "50% 0",
  background,
}) {
  const { poster, video, width, height } = media;
  const frame = useRef(null);
  const player = useRef(null);
  const [moving] = useState(
    () => Boolean(video) && !prefersReducedMotion() && !savesData()
  );
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!moving) return undefined;
    const el = frame.current;
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        nearby.disconnect();
      },
      { rootMargin: "300px 0px" }
    );
    const visible = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.intersectionRatio >= 0.55),
      { threshold: [0, 0.55] }
    );
    nearby.observe(el);
    visible.observe(el);
    return () => {
      nearby.disconnect();
      visible.disconnect();
    };
  }, [moving]);

  useEffect(() => {
    const el = player.current;
    if (!el || !near) return undefined;
    if (!onScreen || paused) {
      el.pause();
      return undefined;
    }
    // Starting a decoder mid-scroll drops frames, so wait for a still page.
    let timer;
    const start = () => {
      window.removeEventListener("scroll", wait);
      // Autoplay can be refused (low power mode): offer the play button then.
      el.play()?.catch((error) => {
        if (error.name === "NotAllowedError") setPaused(true);
      });
    };
    const wait = () => {
      clearTimeout(timer);
      timer = setTimeout(start, SETTLE);
    };
    wait();
    window.addEventListener("scroll", wait, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", wait);
    };
  }, [near, onScreen, paused]);

  const look = { objectFit: fit, objectPosition: position };

  return (
    <div
      ref={frame}
      className="pj-media"
      style={background ? { background } : undefined}
    >
      <img
        src={poster}
        alt={`Screenshot of ${title}`}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={look}
      />
      {moving && (
        <>
          <video
            ref={player}
            className={started ? "is-started" : undefined}
            src={near ? video : undefined}
            poster={near ? poster : undefined}
            preload="none"
            muted
            loop
            playsInline
            aria-hidden="true"
            tabIndex={-1}
            style={look}
            onPlaying={() => setStarted(true)}
          />
          <button
            type="button"
            className={`pj-toggle${paused ? " is-paused" : ""}`}
            aria-label={`${paused ? "Play" : "Pause"} the ${title} recording`}
            onClick={() => {
              // Called inside the tap so a refused autoplay can still start.
              if (paused) player.current.play()?.catch(() => {});
              setPaused(!paused);
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              {paused ? (
                <path d="M4 2.5v11l9.5-5.5z" />
              ) : (
                <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />
              )}
            </svg>
          </button>
        </>
      )}
    </div>
  );
}
