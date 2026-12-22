import React, { useCallback, useRef } from "react";
import { useScrollProgress, prefersReducedMotion, clamp } from "../../hooks/motion";
import "../../styles/closing.css";

const VERSE =
  "“I am the way, the truth, and the life: no man cometh unto the Father, but by me.”";

// 0 as the section comes into view, 1 a little before it is centred.
const measure = (rect, vh) => {
  const start = vh * 0.85;
  const end = Math.max((vh - rect.height) / 2, 0) + vh * 0.14;
  return clamp((start - rect.top) / (start - end));
};

export default function Faith() {
  const root = useRef(null);

  const onProgress = useCallback((p) => {
    const dawn = prefersReducedMotion() ? 1 : p;
    root.current.style.setProperty("--dawn", dawn.toFixed(3));
  }, []);

  useScrollProgress(root, onProgress, { measure, smoothing: 0.1 });

  return (
    <section id="faith" className="faith" ref={root}>
      <div className="faith-light" aria-hidden="true">
        <i className="faith-horizon" />
        <i className="faith-upright" />
        <i className="faith-arms" />
        <i className="faith-heart" />
      </div>
      <div className="wrap faith-words">
        <h2 className="sr-only">Faith</h2>
        <blockquote>
          <p className="faith-verse">
            {VERSE.split(" ").map((word, i) => (
              <React.Fragment key={i}>
                <span style={{ "--i": i }}>{word}</span>{" "}
              </React.Fragment>
            ))}
          </p>
        </blockquote>
        <cite className="faith-cite">John 14:6, KJV</cite>
      </div>
    </section>
  );
}
