import React from "react";
import { Link } from "react-router-dom";

const PATHS = {
  // arrow leaving the site
  out: <path d="M7 17 17 7M8.5 7H17v8.5" />,
  right: <path d="M4 12h15M13 6l6 6-6 6" />,
  down: <path d="M12 4v15M6 13l6 6 6-6" />,
  code: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
  copy: <path d="M9 9h11v11H9zM5 15H4V4h11v1" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M4 8.5h16M4 15.5h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export function Icon({ name, size = 16 }) {
  return (
    <svg
      className={`i-${name}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

/**
 * Picks the right element for a destination: router link for `to`, new tab for
 * off-site URLs and PDFs, plain anchor otherwise.
 */
function Anchor({ to, href, children, ...rest }) {
  if (to) {
    return (
      <Link to={to} {...rest}>
        {children}
      </Link>
    );
  }
  const external = /^https?:|\.pdf$/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Pill button that navigates. variant: "solid" | "line"; small; icon name. */
export function Button({
  variant = "solid",
  small = false,
  icon,
  className = "",
  children,
  ...rest
}) {
  return (
    <Anchor
      className={`btn btn-${variant}${small ? " btn-small" : ""} ${className}`.trim()}
      {...rest}
    >
      {children}
      {icon && <Icon name={icon} />}
    </Anchor>
  );
}

/** Underlined inline link with an optional trailing icon. */
export function TextLink({ icon, className = "", children, ...rest }) {
  return (
    <Anchor className={`text-link ${className}`.trim()} {...rest}>
      {children}
      {icon && <Icon name={icon} />}
    </Anchor>
  );
}
