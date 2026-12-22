import React from "react";
import { Icon } from "./ui";
import { FAITH_LINE, COPYRIGHT } from "../data/portfolio";
import "../styles/closing.css";

/** The footer for the home and projects pages. */
export default function SiteFooterMark() {
  const toTop = () => {
    // Keyboard focus follows the view back up.
    const main = document.getElementById("main");
    if (main) main.focus({ preventScroll: true });
    // Smoothness comes from html { scroll-behavior }, off for reduced motion.
    window.scrollTo(0, 0);
  };

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer-row">
          <p className="site-footer-faith">
            <svg width="16" height="24" viewBox="0 0 16 24" aria-hidden="true">
              <path d="M8 1v22M1.5 7.5h13" />
            </svg>
            <span>{FAITH_LINE}</span>
          </p>
          <p className="site-footer-copy">{COPYRIGHT}</p>
          <button type="button" className="text-link site-footer-top" onClick={toTop}>
            Back to top
            <Icon name="down" />
          </button>
        </div>
      </div>
    </footer>
  );
}
