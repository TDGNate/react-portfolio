import React, { useCallback, useRef } from "react";
import Reveal from "../Reveal";
import PartCanvas from "../PartCanvas";
import { Button, TextLink } from "../ui";
import { useScrollProgress, prefersReducedMotion } from "../../hooks/motion";
import { makullveny, featuredProjects, codingProjects } from "../../data/portfolio";
import "../../styles/home-work.css";

const game = featuredProjects.find((p) => p.id === "game-dev");
const blog = codingProjects.find((p) => p.title === "N8 Tech Blog");
const firstSentence = (text) => `${text.split(". ")[0].replace(/\.$/, "")}.`;

// Lock In sits in front: its big timer is the screen that still reads small.
const [today, lockIn] = makullveny.images.phones;
// Total parallax travel of each phone in px; they differ so they separate.
const PHONES = [
  { ...today, className: "mk-phone-back", travel: 26 },
  { ...lockIn, className: "mk-phone-front", travel: 56 },
];

function Flagship() {
  const stage = useRef(null);
  const phones = useRef([]);

  const onProgress = useCallback((p) => {
    const still = prefersReducedMotion();
    phones.current.forEach((el, i) => {
      if (!el) return;
      const y = still ? 0 : (0.5 - p) * PHONES[i].travel;
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });
  }, []);
  useScrollProgress(stage, onProgress);

  const { dash } = makullveny.images;
  return (
    <article className="mk" ref={stage}>
      <Reveal media className="mk-window">
        <img
          src={dash.src}
          srcSet={dash.srcSet}
          sizes="(min-width: 1772px) 70vw, (min-width: 1352px) 1240px, 92vw"
          width={dash.width}
          height={dash.height}
          alt={dash.alt}
          loading="lazy"
          decoding="async"
        />
      </Reveal>
      <div className="mk-under">
        <div className="mk-phones">
          {PHONES.map((phone, i) => (
            <div
              key={phone.src}
              className={`mk-phone ${phone.className}`}
              ref={(el) => (phones.current[i] = el)}
            >
              <Reveal media index={i + 1} className="mk-bezel">
                <img
                  src={phone.src}
                  width={phone.width}
                  height={phone.height}
                  alt={phone.alt}
                  loading="lazy"
                  decoding="async"
                />
              </Reveal>
            </div>
          ))}
        </div>
        <div className="mk-text">
          <h3 className="display mk-title">{makullveny.title}</h3>
          <p className="lede">{makullveny.tagline}</p>
          <Button href={makullveny.live} icon="out">
            {makullveny.liveLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPreview() {
  return (
    <section id="projects" className="section work">
      <div className="wrap">
        <div className="work-head">
          <h2 className="display h2">A few things I’ve built.</h2>
          <TextLink to="/projects" icon="right">
            All projects
          </TextLink>
        </div>

        <Flagship />

        <div className="work-pair">
          <article>
            <Reveal media className="work-media work-game">
              <PartCanvas
                stage={game.stage}
                labels={false}
                label="A game block on a level floor with a move gizmo"
              />
            </Reveal>
            <div className="work-text">
              <h3 className="display h3">{game.title}</h3>
              <p className="muted">{firstSentence(game.descLong)}</p>
            </div>
          </article>
          <article>
            <Reveal media index={1} className="work-media work-blog">
              <img
                src={blog.media.poster}
                width={blog.media.width}
                height={blog.media.height}
                alt={`Screenshot of ${blog.title}`}
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <div className="work-text">
              <h3 className="display h3">{blog.title}</h3>
              <p className="muted">{firstSentence(blog.desc)}</p>
              <TextLink href={blog.repo} icon="code">
                Code
              </TextLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
