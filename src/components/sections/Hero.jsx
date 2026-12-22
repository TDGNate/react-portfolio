import React, { useRef } from "react";
import { usePointerVars, useOnScreen } from "../../hooks/motion";
import { gearPath, meshPhase } from "../../lib/gear";
import { Button } from "../ui";
import { hero } from "../../data/portfolio";
import portrait from "../../media/nate-portrait.webp";
import "../../styles/hero.css";

// Two gears that really mesh: 40 and 14 teeth, turning at 14:40.
const BIG = 40;
const SMALL = 14;
const R = 232;
const r = (R * SMALL) / BIG;
const DIR = 2.35; // where the small gear sits, in radians
const bigGear = gearPath(BIG, R, DIR);
const smallGear = gearPath(SMALL, r, meshPhase(BIG, SMALL, DIR, DIR));
const sx = Math.cos(DIR) * (R + r);
const sy = Math.sin(DIR) * (R + r);

export default function Hero() {
  const root = useRef(null);
  usePointerVars(root);
  useOnScreen(root);

  return (
    <section className="hero" ref={root} aria-label="Introduction">
      <div className="hero-glow" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="display h1 hero-title">
            {hero.title.split(" ").map((word, i) => (
              <React.Fragment key={i}>
                <span className="hero-word" style={{ "--i": i }}>
                  <span>{word}</span>
                </span>{" "}
              </React.Fragment>
            ))}
          </h1>
          <p className="hero-role">{hero.role}</p>
          <p className="lede hero-body">{hero.body}</p>
          <div className="hero-actions">
            <Button to="/#projects" icon="down">
              See my work
            </Button>
            <Button to="/#contact" variant="line">
              Contact
            </Button>
          </div>
        </div>

        <div className="hero-figure">
          <svg className="hero-gears" viewBox="-320 -320 640 640" aria-hidden="true">
            <g className="gear-big">
              <path d={bigGear} />
              <circle r={R - 24} />
            </g>
            <g transform={`translate(${sx.toFixed(2)} ${sy.toFixed(2)})`}>
              <g className="gear-small">
                <path d={smallGear} />
                <circle r={r * 0.34} />
              </g>
            </g>
          </svg>
          <div className="hero-frame">
            <img
              src={portrait}
              alt="Nate McIlvenny smiling, in a navy suit and tie"
              width="445"
              height="487"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
