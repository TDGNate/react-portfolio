import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../ui";
import {
  skillGroups,
  codingProjects,
  featuredProjects,
  makullveny,
} from "../../data/portfolio";
import "../../styles/home-work.css";

// A skill only claims a project whose tags actually name it.
const TAGS = { "HTML & CSS": ["HTML", "CSS"] };
const PROJECTS = [makullveny, ...featuredProjects, ...codingProjects];
const USED = new Map();
skillGroups.forEach(({ items }) =>
  items.forEach((skill) => {
    const tags = TAGS[skill] || [skill];
    const names = PROJECTS.filter((p) => p.tags.some((t) => tags.includes(t))).map(
      (p) => p.title
    );
    if (names.length) USED.set(skill, names);
  })
);

const SHOWN = 3;
const summary = (names) => {
  const head = names.slice(0, SHOWN);
  const rest = names.length - head.length;
  if (rest) return `${head.join(", ")} and ${rest} more`;
  const last = head.pop();
  return head.length ? `${head.join(", ")} and ${last}` : last;
};

// The skill the keyboard is on, so a passing mouse does not wipe its preview.
const focusedSkill = () => {
  const el = document.activeElement;
  return el?.matches("button.skill:focus-visible") ? el.dataset.skill : null;
};

export default function Skills() {
  // Hover and focus preview a skill; click or tap holds it.
  const [preview, setPreview] = useState(null);
  const [held, setHeld] = useState(null);
  const active = preview || held;

  const clear = () => {
    setPreview(null);
    setHeld(null);
  };

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      // The link is about to go; hand focus back to its skill.
      if (document.activeElement?.closest(".skill-used")) {
        document.querySelector(`button.skill[data-skill="${active}"]`)?.focus();
      }
      clear();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const toggle = (skill) => {
    if (held === skill) clear();
    else {
      setHeld(skill);
      setPreview(skill);
    }
  };

  return (
    <section id="skills" className="section skills">
      <div className="wrap">
        <h2 className="display h2">What I reach for most.</h2>

        {/* Bounds the sticky line, so it never climbs over the heading. */}
        <div>
          <div className="skill-groups" data-active={active ? "true" : undefined}>
            {skillGroups.map((group) => (
              <div className="skill-row" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((skill) => {
                    const names = USED.get(skill);
                    return (
                      <li key={skill} data-on={active === skill ? "true" : undefined}>
                        {names ? (
                          <button
                            type="button"
                            className="skill display"
                            data-skill={skill}
                            aria-pressed={held === skill}
                            aria-describedby="skill-used"
                            onClick={() => toggle(skill)}
                            onPointerEnter={(e) =>
                              e.pointerType === "mouse" && setPreview(skill)
                            }
                            onPointerLeave={(e) =>
                              e.pointerType === "mouse" && setPreview(focusedSkill())
                            }
                            onFocus={() => setPreview(skill)}
                            onBlur={(e) => {
                              // Keep the list up while focus moves to its link.
                              if (!e.relatedTarget?.closest?.(".skill-used")) {
                                setPreview(null);
                              }
                            }}
                          >
                            {skill}
                            <sup aria-hidden="true">{names.length}</sup>
                            <span className="sr-only">
                              , used in {names.length}{" "}
                              {names.length === 1 ? "project" : "projects"}
                            </span>
                          </button>
                        ) : (
                          <span className="skill display">{skill}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <p className="skill-used" id="skill-used" aria-live="polite">
            {active ? (
              <Link to="/projects" onBlur={() => setPreview(null)}>
                <span>
                  <span className="muted">Used in </span>
                  {summary(USED.get(active))} <Icon name="right" />
                </span>
              </Link>
            ) : (
              <span className="muted">Pick one to see where I used it.</span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
