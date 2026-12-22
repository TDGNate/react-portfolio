import React, { useEffect, useRef, useState } from "react";
import { Icon, TextLink } from "../ui";
import SiteFooterMark from "../SiteFooterMark";
import { contactLinks, RESUME_URL } from "../../data/portfolio";
import "../../styles/closing.css";

const ADDRESS = contactLinks.email.replace(/^mailto:/, "");
const [USER, DOMAIN] = ADDRESS.split("@");

const PROFILES = [
  ["LinkedIn", contactLinks.linkedin],
  ["GitHub", contactLinks.github],
  ["CodePen", contactLinks.codepen],
  ["Resume", RESUME_URL],
];

// Older browsers and plain-http pages have no navigator.clipboard.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(field);
    const focused = document.activeElement;
    field.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    field.remove();
    if (focused) focused.focus({ preventScroll: true });
    return ok;
  }
}

export default function Contact() {
  const [status, setStatus] = useState(""); // "", "copied" or "selected"
  const address = useRef(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    const ok = await copyText(ADDRESS);
    // Last resort: select the address so it can be copied by hand.
    if (!ok) window.getSelection().selectAllChildren(address.current);
    setStatus(ok ? "copied" : "selected");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 2000);
  };

  const copied = status === "copied";

  return (
    <>
      <section id="contact" className="section contact">
        <div className="wrap">
          <h2 className="display h2 contact-title">I love building and creating.</h2>
          <p className="lede contact-line">Email is the best way to reach me.</p>

          <div className="contact-email">
            <div className="contact-email-row">
              <a className="display contact-address" href={contactLinks.email} ref={address}>
                {USER}
                <wbr />
                @{DOMAIN}
              </a>
              <button
                type="button"
                className="contact-copy"
                onClick={copy}
                aria-label={copied ? "Copied" : "Copy email address"}
                title={copied ? "Copied" : "Copy email address"}
                data-copied={copied}
              >
                <Icon name={copied ? "check" : "copy"} size={20} />
              </button>
            </div>
            <p className="contact-status" role="status">
              {copied ? "Copied" : status ? "Address selected, copy it from here" : ""}
            </p>
          </div>

          <ul className="contact-links">
            {PROFILES.map(([name, href]) => (
              <li key={name}>
                <TextLink href={href} icon="out">
                  {name}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <SiteFooterMark />
    </>
  );
}
