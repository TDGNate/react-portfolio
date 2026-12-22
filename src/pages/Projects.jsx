import React, { useLayoutEffect, useRef, useState } from "react";
import Reveal from "../components/Reveal";
import PartCanvas from "../components/PartCanvas";
import ProjectMedia from "../components/ProjectMedia";
import SiteFooterMark from "../components/SiteFooterMark";
import { Button, TextLink } from "../components/ui";
import { useTitle } from "../hooks/useTitle";
import { useScrollProgress, prefersReducedMotion } from "../hooks/motion";
import {
  makullveny,
  featuredProjects,
  codingProjects,
  highlights,
  contactLinks,
} from "../data/portfolio";
import "../styles/projects-page.css";

const ART_LABELS = {
  "game-dev": "A game block on a level floor with a move gizmo",
  "web-coding": "A web page sketch with one element selected and measured",
  robotics: "Two meshing gears with centre lines",
};

const FILTERS = [
  { id: "all", label: "All", match: () => true },
  { id: "full", label: "Full stack", match: (t) => t.includes("Express") },
  {
    id: "front",
    label: "Front end",
    match: (t) => t.includes("HTML") && !t.includes("Node.js"),
  },
  { id: "cli", label: "Command line", match: (t) => t.includes("npm") },
];

// Shots that would lose something to a top-aligned 16:10 crop are shown whole,
// on the colour their own edges already have.
const FRAMING = {
  "README Generator": { fit: "contain", position: "50% 50%", background: "#04121f" },
  "Rock Paper Scissors": {
    fit: "contain",
    position: "50% 50%",
    background: "linear-gradient(#1d2512 9%, #394b25 9%)",
  },
  "Weather App": { fit: "contain", position: "50% 0", background: "#212121" },
  "My Todos": {
    fit: "contain",
    position: "50% 50%",
    background:
      "linear-gradient(#1f7adb, #0636c1) 0 0 / 50% 100% no-repeat, linear-gradient(#43e2fe, #2c9de6) 100% 0 / 50% 100% no-repeat",
  },
};

/** The lead feature: the world at full width, the phones standing over it. */
function Flagship() {
  const phones = useRef(null);
  const { images } = makullveny;

  // The phones drift against the screenshot as the page moves (CSS reads --p).
  // Written on the phones' own box, so a frame restyles nothing else.
  useScrollProgress(phones, (p) => {
    phones.current?.style.setProperty("--p", p.toFixed(4));
  });

  return (
    <section className="pj-flag" aria-labelledby="pj-flag-title">
      <div className="wrap">
        <Reveal media className="pj-world">
          <img
            src={images.selah.src}
            srcSet={images.selah.srcSet}
            sizes="(max-width: 600px) 120vw, (min-width: 1772px) 70vw, (min-width: 1352px) 1240px, 92vw"
            width={images.selah.width}
            height={images.selah.height}
            alt={images.selah.alt}
            fetchpriority="high"
            decoding="async"
          />
        </Reveal>

        <div className="pj-flag-body">
          <Reveal className="pj-flag-copy">
            <h2 className="display pj-flag-title" id="pj-flag-title">
              {makullveny.title}
            </h2>
            <p className="pj-flag-tagline">{makullveny.tagline}</p>
            <p className="lede">{makullveny.desc}</p>
            <div className="pj-flag-actions">
              <Button href={makullveny.live} icon="out">
                {makullveny.liveLabel}
              </Button>
              {makullveny.privateSource && (
                <p className="muted pj-private">Source is private</p>
              )}
            </div>
          </Reveal>

          <div className="pj-phones" ref={phones}>
            {images.phones.map((phone, i) => (
              <Reveal key={phone.src} index={i} className="pj-phone-slot">
                <div className="pj-phone">
                  <img
                    src={phone.src}
                    width={phone.width}
                    height={phone.height}
                    alt={phone.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Craft() {
  return (
    <section className="pj-craft wrap" aria-labelledby="pj-craft-title">
      <h2 className="sr-only" id="pj-craft-title">
        Games, client sites and robotics
      </h2>
      {featuredProjects.map((item) => (
        <article className="pj-band" key={item.id}>
          <Reveal media className="pj-art">
            <PartCanvas
              stage={item.stage}
              page={item.stage === 0}
              scale={item.stage === 0 ? 0.9 : 1}
              label={ART_LABELS[item.id]}
            />
          </Reveal>
          <Reveal className="pj-band-copy">
            <h3 className="display pj-band-title">{item.title}</h3>
            <p className="pj-band-where">{item.kicker}</p>
            <p className="lede">{item.descLong}</p>
            <p className="pj-tags">{item.tags.join(", ")}</p>
          </Reveal>
        </article>
      ))}
    </section>
  );
}

function ProjectItem({ project }) {
  return (
    <article className="pj-item">
      <Reveal media className="pj-shot">
        <ProjectMedia
          media={project.media}
          title={project.title}
          {...FRAMING[project.title]}
        />
      </Reveal>
      <Reveal className="pj-item-copy">
        <h3 className="display pj-item-title">{project.title}</h3>
        <p className="pj-item-desc">{project.desc}</p>
        <p className="pj-tags">{project.tags.join(", ")}</p>
        <div className="pj-links">
          {project.live && (
            <TextLink href={project.live} icon="out">
              Live demo<span className="sr-only"> of {project.title}</span>
            </TextLink>
          )}
          <TextLink href={project.repo} icon="code">
            Code<span className="sr-only"> for {project.title}</span>
          </TextLink>
        </div>
      </Reveal>
    </article>
  );
}

const MOVE = { duration: 280, easing: "cubic-bezier(0.77, 0, 0.175, 1)" };

function Builds() {
  const [filter, setFilter] = useState("all");
  const [touched, setTouched] = useState(false);
  const list = useRef(null);
  const before = useRef(null);
  const active = FILTERS.find((f) => f.id === filter);
  const shown = codingProjects.filter((p) => active.match(p.tags));
  const count = shown.length;
  // A project left alone on the last row lies on its side to fill it.
  const last = shown[count - 1];
  const alone = [count % 2 === 1 && "alone-2", count % 3 === 1 && "alone-3"]
    .filter(Boolean)
    .join(" ");

  const choose = (id) => {
    if (id === filter) return;
    if (!prefersReducedMotion()) {
      // Where everything is now, mid-flight positions included.
      before.current = new Map(
        [...list.current.children]
          .filter((el) => !el.hidden)
          .map((el) => [el, el.getBoundingClientRect()])
      );
    }
    setTouched(true);
    setFilter(id);
  };

  // FLIP: survivors slide from their old place, newcomers fade up.
  useLayoutEffect(() => {
    const old = before.current;
    before.current = null;
    if (!old || !list.current.animate) return;
    const items = [...list.current.children];
    items.forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    const moves = items
      .filter((el) => !el.hidden)
      .map((el) => [el, old.get(el), el.getBoundingClientRect()]);
    moves.forEach(([el, from, to]) => {
      // Nothing to animate for items that are off screen before and after.
      const seen = (r) => r && r.bottom > 0 && r.top < window.innerHeight;
      if (!seen(from) && !seen(to)) return;
      // Fade in newcomers, and cards that change shape to fill the last row.
      if (!from || Math.abs(from.width - to.width) > 1) {
        el.animate(
          [{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "none" }],
          MOVE
        );
        return;
      }
      const x = from.left - to.left;
      const y = from.top - to.top;
      if (x || y) {
        el.animate(
          [{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }],
          MOVE
        );
      }
    });
  }, [filter]);

  return (
    <section className="pj-builds wrap" aria-labelledby="pj-builds-title">
      <div className="pj-builds-head">
        <h2 className="display h2" id="pj-builds-title">
          Web and code
        </h2>
        <div className="pj-filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="pj-filter"
              aria-pressed={f.id === filter}
              onClick={() => choose(f.id)}
            >
              {f.label}
              <span className="pj-count">
                {codingProjects.filter((p) => f.match(p.tags)).length}
              </span>
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {touched ? `${count} projects shown` : ""}
      </p>
      {/* Once filtered, scroll reveals are off so nothing can stay hidden. */}
      <ul className={`pj-grid${touched ? " is-filtered" : ""}`} ref={list}>
        {codingProjects.map((project) => (
          <li
            key={project.title}
            hidden={!active.match(project.tags)}
            className={project === last ? alone : undefined}
          >
            <ProjectItem project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Projects() {
  useTitle("Projects");

  return (
    <div className="pj">
      <header className="pj-head wrap">
        <h1 className="display pj-h1">Game dev, web builds and robotics.</h1>
        <p className="lede">
          A study app I build with my brother, games made in Unreal, and the web
          projects I learned on along the way.
        </p>
      </header>

      <Flagship />
      <Craft />
      <Builds />

      <section className="pj-highlights wrap" aria-labelledby="pj-hl-title">
        <h2 className="display h2" id="pj-hl-title">
          Highlights
        </h2>
        <ul>
          {highlights.map((h, i) => (
            <Reveal as="li" key={h.title} index={i}>
              <h3 className="display">{h.title}</h3>
              <p className="muted">{h.sub}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="pj-close wrap" aria-labelledby="pj-close-title">
        <Reveal>
          <h2 className="display h2" id="pj-close-title">
            Curious about a project?
          </h2>
          <p className="lede">Happy to walk through any of these in more detail.</p>
          <div className="pj-close-actions">
            <Button href={contactLinks.email}>Email me</Button>
            <Button to="/#contact" variant="line">
              Contact
            </Button>
          </div>
        </Reveal>
        <SiteFooterMark />
      </section>
    </div>
  );
}
