import React, { useCallback, useRef } from "react";
import Reveal from "../Reveal";
import PartCanvas from "../PartCanvas";
import { useScrollProgress, clamp, prefersReducedMotion } from "../../hooks/motion";
import { about, journey } from "../../data/portfolio";
import "../../styles/about.css";

// Matches the stacked layout in about.css.
const STACKED = "(max-width: 860px) and (min-height: 501px)";

// Each stage holds while its text is being read, then moves through the gap.
const hold = (p) => {
  const i = Math.floor(p);
  const t = clamp((p - i - 0.27) / 0.46);
  return i + t * t * (3 - 2 * t);
};

export default function About() {
  const steps = useRef(null);
  const part = useRef(null);
  const active = useRef(-1);

  const onProgress = useCallback((p) => {
    const last = journey.length - 1;
    const index = Math.round(clamp(p, 0, last));
    // Past the final step the finished gears keep turning with the scroll.
    // With reduced motion each chapter simply shows its finished drawing.
    if (part.current) {
      if (prefersReducedMotion()) part.current.draw(index, 0);
      else part.current.draw(hold(clamp(p, 0, last)), (p - last) * 1.5);
    }
    if (index !== active.current && steps.current) {
      active.current = index;
      [...steps.current.children].forEach((li, i) => {
        li.dataset.on = String(i === index);
      });
    }
  }, []);

  useScrollProgress(steps, onProgress, {
    // 0 when the first step is at the reading line, 1 at the second, and so on.
    // On narrow screens the text sits below the drawing, so the line is lower.
    measure: (rect, vh) => {
      const line = vh * (window.matchMedia(STACKED).matches ? 0.74 : 0.54);
      return clamp(((line - rect.top) / rect.height) * journey.length - 0.5, -0.5, 4);
    },
    smoothing: 0.14,
  });

  return (
    <section id="about" className="section about">
      <div className="wrap">
        <div className="about-intro">
          <Reveal as="h2" className="display h2">
            {about.title}
          </Reveal>
          <Reveal index={1} className="about-text">
            {about.paragraphs.map((p) => (
              <p key={p} className="lede">
                {p}
              </p>
            ))}
          </Reveal>
        </div>

        <div className="journey">
          <div className="journey-stage">
            <PartCanvas
              ref={part}
              label="One object drawn four ways: a web page element, a game block, a data graph, and a machined gear"
            />
          </div>
          <ol className="journey-steps" ref={steps}>
            {journey.map((step) => (
              <li key={step.title}>
                <h3 className="display h3">{step.title}</h3>
                <p className="lede">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
